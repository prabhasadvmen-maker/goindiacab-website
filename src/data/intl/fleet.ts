import { table } from "@/src/data/enUsCluster/types"

// One place for the vehicle and price list on the Swiss, Italian, Thai, Indonesian, Nepal, Russian, German, French, Spanish, UAE, Malaysian, Sri Lankan, Japanese, Saudi, Irish, South African, Swedish, Vietnamese, Korean, Brazilian and Hong Kong guides.
// Per-km rates are the published international ones (see outstationRates in ./helpers); a day = 250 km + ₹500 driver allowance.
const DAY_KM = 250
const DRIVER_DAY = 500
type Lang = "de" | "fr" | "it" | "th" | "id" | "np" | "ru" | "deEu" | "frEu" | "es" | "ae" | "my" | "lk" | "ie" | "za" | "ja" | "sa" | "saEn" | "sv" | "vi" | "ko" | "br" | "hk" | "zhHk"

const LABELS = {
  de: { head: ["Fahrzeug", "Personen", "Pro km", "Pro Tag"], sedan: "Limousine (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} Plätze`, to: " bis ", days: (n: number) => `${n} Tage`, sep: "’", rate: 108, money: (n: string) => `${n}\u00a0CHF` },
  fr: { head: ["Véhicule", "Voyageurs", "Par km", "Par jour"], sedan: "Berline (Dzire, Etios)", bus: (n: number) => `Minibus Tempo Traveller, ${n} places`, to: " à ", days: (n: number) => `${n} jours`, sep: "’", rate: 108, money: (n: string) => `${n}\u00a0CHF` },
  it: { head: ["Veicolo", "Persone", "Al km", "Al giorno"], sedan: "Berlina (Dzire, Etios)", bus: (n: number) => `Tempo Traveller ${n} posti`, to: "–", days: (n: number) => `${n} giorni`, sep: ".", rate: 99.75, money: (n: string) => `${n}\u00a0€` },
  id: { head: ["Mobil", "Penumpang", "Per km", "Per hari"], sedan: "Sedan (Dzire, Etios)", bus: (n: number) => `Tempo Traveller ${n} kursi`, to: "–", days: (n: number) => `${n} hari`, sep: ".", rate: 1 / 197.19, step: 1000, money: (n: string) => `Rp${n}` },
  np: { head: ["Car", "People", "Per km", "Per day"], sedan: "Sedan (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} seats`, to: "–", days: (n: number) => `${n} days`, sep: ",", rate: 1 / 1.6, money: (n: string) => `NPR ${n}` },
  ru: { head: ["Автомобиль", "Человек с багажом", "За км", "За день"], sedan: "Седан (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} мест`, to: "–", days: (n: number) => `${n} ${n < 5 ? "дня" : "дней"}`, sep: "\u00a0", rate: 1 / 0.89, step: 10, money: (n: string) => `≈${n}\u00a0₽` },
  th: { head: ["รถ", "ผู้โดยสาร", "ต่อ กม.", "ต่อวัน"], sedan: "รถเก๋ง (Dzire, Etios)", bus: (n: number) => `รถตู้ Tempo Traveller ${n} ที่นั่ง`, to: "–", days: (n: number) => `${n} วัน`, sep: ",", rate: 2.7528, money: (n: string) => `${n}\u00a0บาท` },
  deEu: { head: ["Fahrzeug", "Personen mit Gepäck", "Pro km", "Pro Tag"], sedan: "Limousine (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} Sitze`, to: "–", days: (n: number) => `${n} Tage`, sep: ".", rate: 99.75, money: (n: string) => `${n}\u00a0€` },
  frEu: { head: ["Véhicule", "Voyageurs avec bagages", "Par km", "Par jour"], sedan: "Berline (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} places`, to: "–", days: (n: number) => `${n} jours`, sep: "\u00a0", rate: 100, money: (n: string) => `${n}\u00a0€` },
  es: { head: ["Vehículo", "Personas con maletas", "Por km", "Por día"], sedan: "Sedán (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} plazas`, to: "–", days: (n: number) => `${n} días`, sep: ".", rate: 99.75, money: (n: string) => `${n}\u00a0€` },
  ae: { head: ["Car", "People with bags", "Per km", "Per day"], sedan: "Sedan (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} seats`, to: "–", days: (n: number) => `${n} days`, sep: ",", rate: 25.3, money: (n: string) => `AED ${n}` },
  my: { head: ["Car", "People with bags", "Per km", "Per day"], sedan: "Sedan (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} seats`, to: "–", days: (n: number) => `${n} days`, sep: ",", rate: 22.4, money: (n: string) => `RM${n}` },
  lk: { head: ["Vehicle", "People with bags", "Per km", "Per day"], sedan: "Sedan (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} seats`, to: "–", days: (n: number) => `${n} days`, sep: ",", rate: 1 / 3.576, step: 10, money: (n: string) => `LKR ${n}` },
  ie: { head: ["Taxi", "People with bags", "Per km", "Per day"], sedan: "Sedan (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} seats`, to: "–", days: (n: number) => `${n} days`, sep: ",", rate: 99.35, money: (n: string) => `€${n}` },
  za: { head: ["Cab", "People with bags", "Per km", "Per day"], sedan: "Sedan (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} seats`, to: "–", days: (n: number) => `${n} days`, sep: ",", rate: 5.18, money: (n: string) => `R${n}` },
  hk: { head: ["Cab", "People with bags", "Per km", "Per day"], sedan: "Sedan (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} seats`, to: "–", days: (n: number) => `${n} days`, sep: ",", rate: 11.93, money: (n: string) => `HK$${n}` },
  zhHk: { head: ["車款", "連行李人數", "每公里", "每日"], sedan: "房車（Dzire、Etios）", bus: (n: number) => `Tempo Traveller ${n} 座小巴`, to: "至", days: (n: number) => `${n} 日`, sep: ",", rate: 11.93, money: (n: string) => `HK$${n}` },
  sv: { head: ["Bil", "Personer med väskor", "Per km", "Per dag"], sedan: "Sedan (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} platser`, to: "–", days: (n: number) => `${n} dagar`, sep: "\u00a0", rate: 8.86, money: (n: string) => `${n}\u00a0kr` },
  vi: { head: ["Xe", "Số người có hành lý", "Mỗi km", "Mỗi ngày"], sedan: "Sedan (Dzire, Etios)", bus: (n: number) => `Tempo Traveller ${n} chỗ`, to: "–", days: (n: number) => `${n} ngày`, sep: ".", rate: 1 / 277, step: 1000, money: (n: string) => `${n}\u00a0₫` },
  ko: { head: ["차종", "짐 포함 인원", "km당", "하루"], sedan: "세단 (Dzire, Etios)", bus: (n: number) => `템포 트래블러 ${n}인승`, to: "~", days: (n: number) => `${n}일`, sep: ",", rate: 1 / 14.25, step: 100, money: (n: string) => `약\u00a0${n}원` },
  br: { head: ["Cab", "Pessoas com malas", "Por km", "Por dia"], sedan: "Sedã (Dzire, Etios)", bus: (n: number) => `Van Tempo Traveller, ${n} lugares`, to: " a ", days: (n: number) => `${n} dias`, sep: ".", rate: 16.36, money: (n: string) => `R$\u00a0${n}` },
  ja: { head: ["車種", "荷物ありの人数", "1km", "1日"], sedan: "セダン（Dzire、Etios）", bus: (n: number) => `テンポトラベラー${n}席`, to: "〜", days: (n: number) => `${n}日間`, sep: ",", rate: 1 / 1.74, step: 10, money: (n: string) => `約${n}円` },
  saEn: { head: ["Car", "People with bags", "Per km", "Per day"], sedan: "Sedan (Dzire, Etios)", bus: (n: number) => `Tempo Traveller, ${n} seats`, to: "–", days: (n: number) => `${n} days`, sep: ",", rate: 25, money: (n: string) => `SAR ${n}` },
  sa: { head: ["السيارة", "الأشخاص مع الحقائب", "لكل كم", "لليوم"], sedan: "سيدان (Dzire, Etios)", bus: (n: number) => `Tempo Traveller ${n} ${n < 11 ? "مقاعد" : "مقعدًا"}`, to: " إلى ", days: (n: number) => n === 2 ? "يومان" : `${n} أيام`, sep: ",", rate: 25, money: (n: string) => `${n} ريال` },
}

/** Full fleet with rate per km, per day and for the given trip lengths, in rupees and the visitor's currency. */
export function fleetTable(lang: Lang, days: number[], caption: string) {
  const l = LABELS[lang]
  const num = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, l.sep)
  const step = "step" in l ? l.step : 1 // rupiah are rounded to the nearest thousand
  const price = (rupees: number) => `₹${num(rupees)} (${l.money(num(Math.round(rupees / l.rate / step) * step))})`
  const fleet: [string, string, number][] = [
    [l.sedan, `2${l.to}3`, 11],
    ["Maruti Ertiga, Kia Carens", `3${l.to}4`, 14],
    ["Toyota Innova Crysta", `4${l.to}5`, 16],
    [l.bus(9), `6${l.to}7`, 20],
    [l.bus(12), `8${l.to}10`, 22],
    [l.bus(16), `11${l.to}14`, 25],
    [l.bus(20), `15${l.to}18`, 28],
    [l.bus(26), `19${l.to}24`, 32],
  ]
  return table(
    [...l.head, ...days.map(l.days)],
    fleet.map(([name, people, km]) => {
      const day = km * DAY_KM + DRIVER_DAY
      return [name, people, `₹${km}`, price(day), ...days.map((d) => price(day * d))]
    }),
    caption
  )
}
