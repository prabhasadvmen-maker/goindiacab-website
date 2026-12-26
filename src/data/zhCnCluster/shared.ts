import { table, type Block } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"

// WhatsApp is blocked in mainland China, so these pages lead with email.
export const EMAIL = "info@goindiacab.com"
export const MAIL = `mailto:${EMAIL}`

export const photo = (m: GuestPhoto, caption: string, alt: string): GuestPhoto => ({ ...m, caption, alt })

export const localRatesZh = (): Block =>
  table(
    ["车型", "座位", "8小时／80公里", "10小时／100公里", "超出每公里"],
    [
      ["轿车（Dzire／Etios）", "4", "₹2,000", "₹2,400", "₹12"],
      ["Maruti Ertiga", "6", "₹2,500", "₹3,000", "₹15"],
      ["Toyota Innova", "6", "₹3,000", "₹3,500", "₹18"],
      ["Innova Crysta", "6", "₹3,500", "₹4,000", "₹20"],
      ["Tempo Traveller（12座）", "12", "₹5,500", "₹6,000", "₹25"],
    ],
    "德里及周边按时段包车的公布价格（印度卢比）。过路费、停车费、邦际税、夜间费和 GST 除非报价另有说明，均另计。"
  )

export const outstationRatesZh = (): Block =>
  table(
    ["车型", "座位", "长途每公里"],
    [
      ["轿车（Dzire／Etios）", "4", "₹11"],
      ["SUV（Ertiga／Carens）", "6", "₹14"],
      ["Innova Crysta", "6–7", "₹16"],
      ["Tempo Traveller 小巴", "9／12／16／20／26", "₹20／₹22／₹25／₹28／₹32"],
    ],
    "离开德里地区后的每公里价格。司机每日补贴、过路费和税费在报价中单独列出。"
  )
