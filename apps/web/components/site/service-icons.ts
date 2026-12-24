// One icon per (drawn filled in IconTile) citizen-charter service, used by the home page and the services pages.
import {
  HouseLine,
  HardHat,
  HandCoins,
  Buildings,
  Scroll,
  ClipboardText,
  GraduationCap,
  HandHeart,
  Info,
  Receipt,
  Storefront,
  Waves,
} from "@phosphor-icons/react/ssr"
import type { Icon } from "@phosphor-icons/react"

export const SERVICE_ICON: Record<string, Icon> = {
  "development-projects": HardHat,
  "pond-land-lease": Waves,
  "dak-bungalow-stay": HouseLine,
  "education-stipend": GraduationCap,
  "auditorium-rental": Buildings,
  "market-shop-allotment": Storefront,
  "contractor-licence": Scroll,
  "licence-renewal": ClipboardText,
  "contractor-bill": Receipt,
  "security-refund": HandCoins,
  "financial-assistance": HandHeart,
  miscellaneous: Info,
}

export const serviceIcon = (slug: string): Icon => SERVICE_ICON[slug] ?? Info
