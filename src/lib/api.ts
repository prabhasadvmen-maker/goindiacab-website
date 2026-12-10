import type { AirportFareInfo } from "@/src/lib/booking";
// GoIndiaCab — API Client
// Base URL from environment variable
const BASE = process.env.NEXT_PUBLIC_API_URL || "";

// ─── Generic fetch with 10s timeout ───────────────────────────────────────────
async function apiFetch<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const isPayment = path.includes("/payment/");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), isPayment ? 30_000 : 10_000);
  try {
    const res = await fetch(`${BASE}${path}`, {
      ...options,
      signal: controller.signal,
      headers: { "Content-Type": "application/json", ...(options?.headers ?? {}) },
    });
    const json = await res.json();
    if (!res.ok) throw new ApiError(res.status, json.error ?? "SERVER_ERROR", json.message ?? "Something went wrong");
    return json as T;
  } finally {
    clearTimeout(timer);
  }
}

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

/** PDF receipt for a booking (the server sends it as a download). */
export const receiptUrl = (bookingId: string) => `${BASE}/api/booking/${encodeURIComponent(bookingId)}/receipt`;

// ─── 1. Location Autocomplete ─────────────────────────────────────────────────
export type LocationSuggestion = { label: string; value: string };

// FROM — only DB cities (North India list)
export async function suggestLocations(q: string, outstation = false): Promise<LocationSuggestion[]> {
  if (q.trim().length < 2) return [];
  try {
    const data = await apiFetch<{ suggestions: LocationSuggestion[] }>(
      `/api/locations/suggest?q=${encodeURIComponent(q)}${outstation ? "&area=outstation" : ""}`
    );
    return data.suggestions ?? [];
  } catch {
    return [];
  }
}

// TO — Google Places API (unlimited, any location in India)
export async function suggestDestinations(q: string, airportsOnly = false, city = "", outstation = false): Promise<LocationSuggestion[]> {
  if (q.trim().length < 2) return [];
  try {
    const data = await apiFetch<{ suggestions: LocationSuggestion[] }>(
      `/api/locations/suggest-destination?q=${encodeURIComponent(q)}${airportsOnly ? "&type=airport" : ""}${city ? `&city=${encodeURIComponent(city)}` : ""}${outstation ? "&area=outstation" : ""}`
    );
    return data.suggestions ?? [];
  } catch {
    return [];
  }
}

/** Outstation guard: are all these places inside the served cities? Fails open if the check itself errors. */
export async function checkServiceable(places: string[]): Promise<boolean> {
  try {
    const data = await apiFetch<{ serviceable: boolean }>(`/api/locations/serviceable?places=${encodeURIComponent(places.join("|"))}`);
    return data.serviceable !== false;
  } catch {
    return true;
  }
}

/** "Use my current location": GPS point -> street address. Throws ApiError when no address can be found. */
export async function reverseGeocodeApi(lat: number, lng: number): Promise<{ address: string }> {
  return apiFetch<{ address: string }>(`/api/locations/reverse?lat=${lat}&lng=${lng}`);
}

// ─── 2. Distance Calculation ──────────────────────────────────────────────────
export type DistanceResult = {
  distanceKm: number;
  durationMins: number;
  routeLabel: string;
  source: "admin" | "cache" | "api";
};

/** "Delhi / NCR, India" -> "Delhi"; "Agra, Uttar Pradesh" keeps its state so same-named places are not confused. */
const cityName = (s: string) =>
  s.replace(/\s*\/\s*NCR/i, "").replace(/,?\s*India\s*$/i, "").trim();

/** null = could not calculate; throws ApiError(SERVICE_NOT_AVAILABLE) when the pickup is outside the service area. */
export async function getDistanceApi(from: string, to: string, stop?: string): Promise<DistanceResult | null> {
  try {
    const stopQs = stop?.trim() ? `&stop=${encodeURIComponent(cityName(stop))}` : "";
    return await apiFetch<DistanceResult>(
      `/api/distance?from=${encodeURIComponent(cityName(from))}&to=${encodeURIComponent(cityName(to))}${stopQs}`
    );
  } catch (err) {
    if (err instanceof ApiError && err.code === "SERVICE_NOT_AVAILABLE") throw err;
    return null;
  }
}

// ─── 3a. Vehicle List ─────────────────────────────────────────────────────────
export type VehiclePackage = {
  label: string;
  hours: number;
  km: number;
  price: number;
};

export type ApiVehicle = {
  id: string;
  name: string;
  model: string;
  seats: number;
  bags: number;
  rating: number;
  gstPercent: number;
  fuelType?: string;
  imageUrl: string;
  packages: VehiclePackage[];
};

/** null = the request failed; [] = the request worked but no vehicle is active. */
export async function getVehicles(): Promise<ApiVehicle[] | null> {
  try {
    const data = await apiFetch<{ vehicles: ApiVehicle[] }>("/api/fare/vehicles");
    return data.vehicles ?? [];
  } catch {
    return null;
  }
}

// ─── 3c. Website config (popular cities, local packages, policy) ─────────────
export type WebConfig = {
  popularCities: { name: string; state: string }[];
  /** Cities where Hourly Rentals can start; empty = no restriction. */
  hourlyCities: { name: string; state: string }[];
  localPackages: { label: string; hours: number; km: number }[];
  maxSeats: number;
  freeCancelMinutes: number;
  partPaymentPercent: number;
  /** Customers may book now and pay the whole fare to the driver. Only true when the server says so. */
  cashToDriverEnabled: boolean;
  policies: { kind: "included" | "excluded"; title: string; text: string; tripTypes?: string[] }[];
  addons: WebAddon[];
  /** Destination surcharges (e.g. Char Dham +70% on the per-km rate); the server applies them to every fare. */
  fareZones?: FareZone[];
};

/** A fare zone: trips whose pickup, drop or stop matches a keyword pay surchargePercent more per km. */
export type FareZone = {
  code: string;
  name: string;
  group: string;
  keywords: string[];
  surchargePercent: number;
  tripTypes: string[];
  vehicleTypes: string[];
};

/** Optional checkout extras; the server prices them again when the booking is created. */
export type WebAddon = {
  code: string;
  title: string;
  price: number;
  unit: "flat" | "perKm";
  badge: string;
  tripTypes: string[];
};

let configPromise: Promise<WebConfig | null> | null = null;

/** Cached for the lifetime of the page; a failed load is retried on the next call. */
export function getWebConfig(): Promise<WebConfig | null> {
  if (!configPromise) {
    configPromise = apiFetch<WebConfig>("/api/web-config")
      .then((c): WebConfig => ({
        ...c,
        popularCities: c.popularCities ?? [],
        hourlyCities: c.hourlyCities ?? [],
        cashToDriverEnabled: c.cashToDriverEnabled === true,
        localPackages: c.localPackages ?? [],
        policies: c.policies ?? [],
        addons: c.addons ?? [],
      }))
      .catch(() => {
        configPromise = null;
        return null;
      });
  }
  return configPromise;
}

export const formatCancelWindow = (mins: number) =>
  mins >= 60 && mins % 60 === 0 ? `${mins / 60}hr` : `${mins}min`;

// ─── 3b. Fare Calculation ─────────────────────────────────────────────────────
export type FareResult = {
  baseFare: number;
  extraKmFare: number;
  driverAllowance: number;
  gst: number;
  total: number;
  billableKm: number;
  includedKm: number;
  perKmAfter: number;
  includedHours?: number;
  perHourAfter?: number;
  /** Airport trips: how the fare was worked out (minimum fare / + extra km / per km). */
  airport?: AirportFareInfo;
  paymentOptions: {
    full: { paidNow: number; payLater: number };
    part: { percent: number; paidNow: number; payLater: number };
  };
};

export async function calculateFareApi(params: {
  vehicleType: string;
  distanceKm: number;
  tripType: string;
  package?: string;
  days?: number;
  airportDir?: string;
  /** Searched places: the server uses them to apply fare-zone surcharges (e.g. Char Dham). */
  from?: string;
  to?: string;
  stop?: string;
}): Promise<FareResult | null> {
  try {
    return await apiFetch<FareResult>("/api/fare/calculate", {
      method: "POST",
      body: JSON.stringify(params),
    });
  } catch {
    return null;
  }
}

// ─── 3d. Coupons ──────────────────────────────────────────────────────────────
export type CartQuery = {
  vehicleType: string;
  distanceKm: number;
  tripType: string;
  package?: string;
  days?: number;
  airportDir?: string;
  /** Searched places, so the coupon is checked against the same (zone-priced) fare as the search. */
  from?: string;
  to?: string;
  stop?: string;
};

export type CouponOffer = {
  code: string;
  title: string;
  description: string;
  eligible: boolean;
  discount: number;
  reason: string;
};

export type CouponResult = {
  valid: true;
  code: string;
  title: string;
  discount: number;
  total: number;
  finalTotal: number;
};

export async function getAvailableCoupons(cart: CartQuery): Promise<CouponOffer[]> {
  const qs = new URLSearchParams({
    vehicleType: cart.vehicleType,
    distanceKm: String(cart.distanceKm),
    tripType: cart.tripType,
    ...(cart.package ? { package: cart.package } : {}),
    ...(cart.airportDir ? { airportDir: cart.airportDir } : {}),
    ...(cart.days ? { days: String(cart.days) } : {}),
    ...(cart.from ? { from: cart.from } : {}),
    ...(cart.to ? { to: cart.to } : {}),
    ...(cart.stop ? { stop: cart.stop } : {}),
  });
  try {
    const data = await apiFetch<{ coupons: CouponOffer[] }>(`/api/coupons/available?${qs.toString()}`);
    return data.coupons ?? [];
  } catch {
    return [];
  }
}

/** Throws ApiError with a customer-readable message when the coupon cannot be applied. */
export async function validateCoupon(cart: CartQuery & { code: string; mobile?: string }): Promise<CouponResult> {
  return apiFetch<CouponResult>("/api/coupons/validate", { method: "POST", body: JSON.stringify(cart) });
}

// ─── 4. Create Booking ────────────────────────────────────────────────────────
export type CreateBookingPayload = {
  passenger: {
    name: string;
    mobile: string;
    email: string;
    pickupAddress: string;
    dropAddress?: string;
    instructions?: string;
  };
  trip: {
    from: string;
    to: string;
    stop?: string;
    date: string;
    time: string;
    tripType: string;
    distanceKm: number;
    package?: string;
    airportDir?: string;
    days?: number;
    returnDate?: string;
  };
  vehicle: { id: string };
  fare: { paymentOption: "part" | "full" | "cash"; couponCode?: string; addons?: string[] };
};

export type CreateBookingResult = {
  success: true;
  bookingId: string;
  status: string;
  fare: {
    total: number;
    discount: number;
    couponCode: string;
    paymentOption: string;
    paidNow: number;
    payLater: number;
  };
  message: string;
};

export async function createBooking(payload: CreateBookingPayload): Promise<CreateBookingResult> {
  return apiFetch<CreateBookingResult>("/api/booking/create", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// ─── 5. Get Booking ───────────────────────────────────────────────────────────
export type BookingDetail = {
  bookingId: string;
  /** Airport bookings: the slab that priced the trip. */
  airportPricing?: AirportFareInfo;
  status: string;
  paymentStatus: "pending" | "paid" | "failed";
  passenger: {
    name: string;
    mobile: string;
    email: string;
    pickupAddress: string;
  };
  trip: {
    from: string;
    to: string;
    stop?: string;
    date: string;
    time: string;
    tripType: string;
    distanceKm: number;
  };
  vehicle: { name: string; model: string };
  fare: {
    discount?: number;
    couponCode?: string;
    baseFare: number;
    extraKmFare: number;
    driverAllowance: number;
    gst: number;
    total: number;
    paidNow: number;
    payLater: number;
  };
  bookedAt: string;
  confirmedAt?: string;
  statusHistory?: { status: string; at: string }[];
  cancelReason?: string;
  driver?: { name: string; phone: string; vehicleNumber: string } | null;
};

export async function getBooking(bookingId: string): Promise<BookingDetail | null> {
  try {
    return await apiFetch<BookingDetail>(`/api/booking/${encodeURIComponent(bookingId)}`);
  } catch {
    return null;
  }
}

// ─── 6. Create Payment Order ──────────────────────────────────────────────────
export type PaymentOrder = {
  orderId: string;
  amount: number; // paise
  currency: string;
  keyId: string;
};

export async function createPaymentOrder(bookingId: string): Promise<PaymentOrder> {
  return apiFetch<PaymentOrder>("/api/payment/create-order", {
    method: "POST",
    body: JSON.stringify({ bookingId }),
  });
}

// ─── 7. Verify Payment ────────────────────────────────────────────────────────
export type VerifyPaymentPayload = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  bookingId: string;
};

export type VerifyPaymentResult = {
  success: boolean;
  bookingId: string;
  paymentId: string;
  status: string;
};

export async function verifyPayment(payload: VerifyPaymentPayload): Promise<VerifyPaymentResult> {
  return apiFetch<VerifyPaymentResult>("/api/payment/verify", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// ─── 8. Contact Inquiry ───────────────────────────────────────────────────────
export type ContactInquiryPayload = {
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  serviceType?: string;
  pickupLocation?: string;
  dropLocation?: string;
  travelDate?: string;
  passengers?: number;
};

export async function submitContactInquiry(payload: ContactInquiryPayload): Promise<{ success: boolean; message: string }> {
  return apiFetch<{ success: boolean; message: string }>("/api/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
