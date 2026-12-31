import type { VnPage } from "./shared"
import { HUB } from "./shared"
import { hanhHuong } from "./hanhHuong"
import { tourDoan } from "./tourDoan"
import { visa } from "./visa"
import { tajMahal } from "./tajMahal"
import { tamGiacVang } from "./tamGiacVang"
import { sanBay } from "./sanBay"
import { varanasi } from "./varanasi"
import { ladakhKashmir } from "./ladakhKashmir"
import { thoiTiet } from "./thoiTiet"

export const VN_HUB_PATH = HUB
export const VN_PUBLISHED = "2026-12-31"
export const viVnClusterPages: VnPage[] = [tajMahal, tamGiacVang, sanBay, varanasi, hanhHuong, tourDoan, ladakhKashmir, thoiTiet, visa]
export const VI_VN_CLUSTER_SLUGS = viVnClusterPages.map((p) => p.slug)
export const viVnClusterHref = (slug: string) => `/vi-vn/${slug}`
export const getViVnCluster = (slug: string) => viVnClusterPages.find((p) => p.slug === slug)
