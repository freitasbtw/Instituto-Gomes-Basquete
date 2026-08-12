import Image from "next/image"
import Link from "next/link"
import { CalendarDays, Mail, MapPin } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa6"

import {
  address,
  email,
  mapsSearchUrl,
  navItems,
  socialLinks,
  whatsappUrl,
} from "@/lib/site-data"

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 text-sm text-neutral-500 sm:px-8 lg:grid-cols-[1.15fr_0.8fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo-igb.png"
              alt=""
              width={40}
              height={40}
              className="rounded-md"
            />
            <span>Instituto Gomes Basquete</span>
          </div>
          <p className="mt-4 max-w-sm leading-6">
            Projeto sem fins lucrativos com basquete, acolhimento e formação
            para crianças e adolescentes.
          </p>
        </div>

        <div>
          <p className="font-semibold text-neutral-950">Navegação</p>
          <div className="mt-4 grid gap-2">
            {navItems.map((item) => (
              <Link key={item.href} className="inline-flex items-center gap-2 transition hover:text-neutral-950" href={item.href}>
                <item.icon className="size-4 text-[#d9491e]" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="font-semibold text-neutral-950">Fale com o Instituto</p>
          <div className="mt-4 grid gap-3">
            <a className="flex items-start gap-3 transition hover:text-neutral-950" href={whatsappUrl} target="_blank" rel="noreferrer">
              <FaWhatsapp className="mt-0.5 size-4 shrink-0 text-[#d9491e]" />
              WhatsApp
            </a>
            <a className="flex items-start gap-3 transition hover:text-neutral-950" href={`mailto:${email}`}>
              <Mail className="mt-0.5 size-4 shrink-0 text-[#d9491e]" />
              <span className="break-all">{email}</span>
            </a>
            <a className="flex items-start gap-3 leading-6 transition hover:text-neutral-950" href={mapsSearchUrl} target="_blank" rel="noreferrer">
              <MapPin className="mt-1 size-4 shrink-0 text-[#d9491e]" />
              {address}
            </a>
            <Link className="flex items-center gap-3 font-semibold text-neutral-800 transition hover:text-[#b93c17]" href="/atividades">
              <CalendarDays className="size-4 text-[#d9491e]" />
              Ver atividades e horários
            </Link>
          </div>

          <p className="mt-7 font-semibold text-neutral-950">Redes sociais</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                className="inline-flex size-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-700 transition hover:border-[#f05a28] hover:text-[#d9491e]"
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <social.icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-200 px-5 py-5 text-center text-xs text-neutral-500 sm:px-8">
        Instituto Gomes Basquete · Esporte, acolhimento e formação para a comunidade.
      </div>
    </footer>
  )
}
