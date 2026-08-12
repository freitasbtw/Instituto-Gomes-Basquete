import Link from "next/link"
import { CalendarDays, MapPinned } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa6"

import { mapsSearchUrl, whatsappUrl } from "@/lib/site-data"

const actionClass =
  "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-lg px-2 text-[11px] font-semibold text-neutral-700 transition active:bg-neutral-100"

export function MobileQuickActions() {
  return (
    <nav
      aria-label="Ações rápidas"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-white/96 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-12px_30px_rgba(15,15,15,0.08)] backdrop-blur-xl md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-1">
        <Link href="/atividades" className={actionClass}>
          <CalendarDays className="size-5 text-[#d9491e]" />
          Horários
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-lg bg-[#f05a28] px-2 text-[11px] font-semibold text-white shadow-sm transition active:bg-[#d9491e]"
        >
          <FaWhatsapp className="size-5" />
          WhatsApp
        </a>
        <a href={mapsSearchUrl} target="_blank" rel="noreferrer" className={actionClass}>
          <MapPinned className="size-5 text-[#d9491e]" />
          Como chegar
        </a>
      </div>
    </nav>
  )
}
