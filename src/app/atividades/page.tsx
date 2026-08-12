import Image from "next/image"
import { Clock } from "lucide-react"

import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { activities, siteImages } from "@/lib/site-data"

export const metadata = {
  title: "Atividades | Instituto Gomes Basquete",
}

export default function AtividadesPage() {
  return (
    <main className="bg-white text-neutral-950">
      <PageHero
        title="Atividades e horários"
        description="Confira a programação semanal do Instituto Gomes Basquete, com esporte, lutas, dança, bem-estar e atividades culturais."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100">
            <Image
              src={siteImages.activities}
              alt="Crianças e adolescentes em treino coletivo de basquete"
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
          </div>
          <SectionHeading
            label="Formação integral"
            title="Uma programação para diferentes idades e interesses."
            description="As atividades promovem saúde, disciplina, criatividade, convivência e novas experiências para crianças, jovens, adultos e idosos da comunidade."
          />
        </div>
      </section>

      <section className="bg-neutral-950 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div>
            <p className="text-sm font-semibold tracking-[0.08em] text-[#ff8a4d] uppercase">
              Programação semanal
            </p>
            <h2 className="mt-3 max-w-4xl text-4xl leading-tight font-semibold tracking-normal md:text-5xl">
              Encontre a atividade e o melhor horário para participar.
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-300">
              Consulte abaixo os dias, horários e turmas informados pelo Instituto.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {activities.map((activity) => (
              <Card
                key={activity.title}
                className="h-full rounded-lg border-white/12 bg-white/[0.06] text-white ring-white/10"
              >
                <CardHeader>
                  <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-[#f05a28] text-white">
                    <activity.icon className="size-6" />
                  </div>
                  <CardTitle className="text-2xl font-semibold">{activity.title}</CardTitle>
                  <CardDescription className="text-base leading-7 text-neutral-300">
                    {activity.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="flex items-start gap-3 border-t border-white/12 pt-4 text-sm font-semibold text-white">
                    <Clock className="mt-0.5 size-4 shrink-0 text-[#ff8a4d]" />
                    <div className="grid gap-2">
                      {activity.schedule.map((schedule) => (
                        <p key={schedule} className="leading-6">
                          {schedule}
                        </p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
