import {
  Activity,
  Accessibility,
  Brain,
  CalendarDays,
  GraduationCap,
  HeartHandshake,
  History,
  House,
  Images,
  Mail,
  MapPin,
  MessageSquareText,
  Scissors,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  Users,
} from "lucide-react"
import { FaFacebookF, FaInstagram, FaThreads, FaWhatsapp } from "react-icons/fa6"

const whatsappMessage =
  "Olá! Tenho interesse nas aulas gratuitas de basquete do Instituto Gomes Basquete. Poderiam me informar os horários, faixas etárias e como fazer a inscrição?"

export const whatsappUrl = `https://api.whatsapp.com/send?phone=555511952929246&text=${encodeURIComponent(
  whatsappMessage
)}`

export const email = "institutogomesbasquete@gmail.com"

export const instagramUrl = "https://www.instagram.com/instituto_gomesbasquete/"

export const facebookUrl =
  "https://web.facebook.com/p/Instituto-Gomes-Basquete-100041372181550/?_rdc=1&_rdr#"

const facebookPluginPageUrl =
  "https://www.facebook.com/p/Instituto-Gomes-Basquete-100041372181550/"

export const facebookWidgetUrl = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
  facebookPluginPageUrl
)}&tabs=timeline&width=500&height=560&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`

export const address =
  "Av. Cônego José Salomon, 755 - Jardim Felicidade (Zona Norte), São Paulo - SP, 02918-170"

export const mapsEmbedUrl =
  "https://www.google.com/maps?q=Instituto%20Gomes%20Basquete%2C%20Av.%20C%C3%B4nego%20Jos%C3%A9%20Salomon%2C%20755%20-%20Jardim%20Felicidade%20%28Zona%20Norte%29%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2002918-170&z=17&output=embed"

export const mapsSearchUrl =
  "https://www.google.com/maps/search/?api=1&query=Instituto%20Gomes%20Basquete%2C%20Av.%20C%C3%B4nego%20Jos%C3%A9%20Salomon%2C%20755%20-%20Jardim%20Felicidade%20%28Zona%20Norte%29%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2002918-170"

export const navItems = [
  { label: "Início", href: "/", icon: House },
  { label: "Quem somos", href: "/quem-somos", icon: Users },
  { label: "Atividades", href: "/atividades", icon: CalendarDays },
  { label: "Histórico", href: "/historico", icon: History },
  { label: "Depoimentos", href: "/depoimentos", icon: MessageSquareText },
  { label: "Parceiros", href: "/parceiros", icon: HeartHandshake },
  { label: "Contato", href: "/contato", icon: Mail },
]

export const socialLinks = [
  {
    label: "Instagram",
    href: instagramUrl,
    icon: FaInstagram,
  },
  {
    label: "Threads",
    href: "https://www.threads.com/@instituto_gomesbasquete",
    icon: FaThreads,
  },
  {
    label: "Facebook",
    href: facebookUrl,
    icon: FaFacebookF,
  },
]

export const siteImages = {
  hero: "/images/site/clinica-dante-acao.jpeg",
  project: "/images/site/clinica-dante-grupo-criancas.jpeg",
  activities: "/images/site/clinica-dante-roda.jpeg",
  history: "/images/site/clinica-dante-grupo-jovens.jpeg",
}

export const activities = [
  {
    title: "Basquete",
    description:
      "Treinos gerais e por categoria para desenvolver fundamentos, disciplina, convivência e evolução esportiva.",
    schedule: [
      "Turma geral: segundas, quartas e sextas, 17h às 18h30",
      "Sub-12: segundas, 18h30 às 20h",
      "Sub-16: quartas, às 20h; sábados, 12h às 14h",
      "Master masculino: sextas, 18h30 às 19h50",
    ],
    icon: Trophy,
    featured: true,
  },
  {
    title: "Ginástica funcional",
    description:
      "Exercícios funcionais voltados à mobilidade, força, equilíbrio e condicionamento físico.",
    schedule: ["Segundas e sextas, 8h às 9h"],
    icon: Activity,
    featured: true,
  },
  {
    title: "Capoterapia",
    description:
      "Atividade adaptada que combina movimentos, música, convivência e bem-estar.",
    schedule: ["Segundas, 9h às 10h"],
    icon: Accessibility,
  },
  {
    title: "Pilates",
    description:
      "Prática de fortalecimento, postura, consciência corporal e mobilidade.",
    schedule: ["Terças e quartas, 8h às 9h"],
    icon: Activity,
  },
  {
    title: "Yoga",
    description:
      "Exercícios de respiração, equilíbrio, flexibilidade e concentração.",
    schedule: ["Sextas, 9h30 às 10h30"],
    icon: Activity,
  },
  {
    title: "Futsal",
    description:
      "Treinos coletivos para trabalhar técnica, agilidade, cooperação e espírito de equipe.",
    schedule: [
      "Terças e quintas, 18h30 às 19h30",
      "Terças e quintas, 19h30 às 20h30",
    ],
    icon: Trophy,
  },
  {
    title: "Esgrima",
    description:
      "Prática esportiva de estratégia, coordenação, precisão e tomada de decisão.",
    schedule: [
      "Quartas e sextas, 9h30 às 11h30",
      "Quartas e sextas, 14h às 16h30",
      "Quartas e sextas, 17h às 19h",
    ],
    icon: Swords,
  },
  {
    title: "Taekwondo",
    description:
      "Arte marcial voltada à disciplina, coordenação, respeito e condicionamento.",
    schedule: ["Sextas, 19h30 às 20h30"],
    icon: Shield,
  },
  {
    title: "Muay Thai",
    description:
      "Treino de luta com foco em técnica, resistência, disciplina e condicionamento físico.",
    schedule: ["Terças, 20h às 21h"],
    icon: Shield,
  },
  {
    title: "Capoeira",
    description:
      "Expressão cultural que reúne movimento, ritmo, musicalidade e convivência.",
    schedule: ["Quintas, 19h30 às 20h30"],
    icon: Shield,
  },
  {
    title: "Judô",
    description:
      "Arte marcial que desenvolve disciplina, respeito, equilíbrio e autocontrole.",
    schedule: ["Quartas, 19h30 às 20h30"],
    icon: Shield,
  },
  {
    title: "Ballet",
    description:
      "Atividade de técnica, postura, musicalidade, coordenação e expressão corporal.",
    schedule: ["Segundas, 18h às 19h"],
    icon: Sparkles,
  },
  {
    title: "Dança espanhola",
    description:
      "Prática de dança com ritmo, expressão corporal, cultura e convivência.",
    schedule: ["Segundas, 19h30 às 20h30"],
    icon: Sparkles,
  },
  {
    title: "Ritmos",
    description:
      "Aula de dança, movimento e condicionamento ao som de diferentes ritmos.",
    schedule: ["Quintas, 19h30 às 20h30"],
    icon: Sparkles,
  },
  {
    title: "Tricô, crochê e bordado",
    description:
      "Encontro de trabalhos manuais para criatividade, aprendizado e troca de experiências.",
    schedule: ["Quartas, 17h às 18h"],
    icon: Scissors,
  },
  {
    title: "Xadrez",
    description:
      "Atividade de foco, raciocínio e estratégia para complementar a formação dos participantes.",
    schedule: ["Sextas, 14h às 16h"],
    icon: Brain,
    featured: true,
  },
]

export const featuredActivities = activities.filter((activity) => activity.featured)

export const pillars = [
  {
    title: "Acolhimento",
    description:
      "Um espaço de pertencimento para crianças, adolescentes e famílias da comunidade assistida.",
    icon: HeartHandshake,
  },
  {
    title: "Formação",
    description:
      "Valores familiares, rotina saudável e desenvolvimento socioemocional por meio do esporte.",
    icon: Users,
  },
  {
    title: "Futuro",
    description:
      "Oportunidade de evolução atlética e ganho de bolsas em escolas e faculdades.",
    icon: GraduationCap,
  },
]

export const memoryAreas = [
  {
    title: "Histórias de atletas",
    description:
      "Relatos de jovens, famílias e ex-atletas que mostram como o esporte marca a vida dentro e fora da quadra.",
    icon: MessageSquareText,
  },
  {
    title: "Vivência na quadra",
    description:
      "Treinos, jogos, clínicas e encontros que revelam a rotina de aprendizado do Instituto.",
    icon: Images,
  },
  {
    title: "Eventos e conquistas",
    description:
      "Momentos importantes da trajetória, parcerias, reportagens e ações que fortaleceram o projeto.",
    icon: History,
  },
]

export const historyTimeline = [
  {
    period: "Reportagem do SBT",
    title: "Reportagem realizada pelo SBT com o Instituto",
    description:
      "O Instituto recebeu a equipe do SBT para uma reportagem em quadra, acompanhando os atletas durante atividades, treinos e momentos de integração por meio do basquete.",
    images: [
      {
        src: "/images/site/reportagem-sbt-foto-grupo.jpeg",
        alt: "Atletas do Instituto Gomes Basquete reunidos com a repórter do SBT após a reportagem",
      },
      {
        src: "/images/site/reportagem-sbt-entrevista.jpeg",
        alt: "Entrevista realizada pelo SBT durante atividade do Instituto Gomes Basquete",
      },
      {
        src: "/images/site/reportagem-sbt-gravacao-quadra.jpeg",
        alt: "Equipe de reportagem acompanhando os atletas do Instituto em quadra",
      },
      {
        src: "/images/site/reportagem-sbt-atleta-arremesso.jpeg",
        alt: "Atleta do Instituto realizando arremesso durante atividade acompanhada pelo SBT",
      },
      {
        src: "/images/site/reportagem-sbt-atividade-quadra.jpeg",
        alt: "Jovens do Instituto participando de exercício de basquete durante a reportagem",
      },
      {
        src: "/images/site/reportagem-sbt-orientacao-equipe.jpeg",
        alt: "Atletas do Instituto reunidos para orientação durante a reportagem do SBT",
      },
      {
        src: "/images/site/reportagem-sbt-atletas-treino.jpeg",
        alt: "Atletas do Instituto Gomes Basquete posicionados para atividade de treino",
      },
      {
        src: "/images/site/reportagem-sbt-bastidores-grupo.jpeg",
        alt: "Atletas e equipe reunidos nos bastidores da reportagem do SBT",
      },
    ],
  },
  {
    period: "Evento NBA no Pacaembu",
    title: "Participação em evento de basquete da NBA no Pacaembu",
    description:
      "Os atletas do Instituto participaram de um evento de basquete da NBA no Pacaembu, vivenciando atividades e experiências em quadra.",
    images: [
      {
        src: "/images/site/evento-nba-pacaembu-quadra.jpeg",
        alt: "Atletas do Instituto Gomes Basquete participando de atividade da NBA no Pacaembu",
      },
      {
        src: "/images/site/evento-nba-pacaembu-grupo.jpeg",
        alt: "Jovens do Instituto reunidos em quadra durante evento da NBA no Pacaembu",
      },
      {
        src: "/images/site/evento-nba-pacaembu-atletas.jpeg",
        alt: "Atletas do Instituto participando de atividade orientada no evento da NBA no Pacaembu",
      },
    ],
  },
  {
    period: "Clínica de basquete 3x3",
    title: "Clínica de basquete com a atleta profissional de 3x3 Cristal Rocha",
    description:
      "A atleta profissional de basquete 3x3 Cristal Rocha participou de uma clínica com os jovens do Instituto, compartilhando sua experiência e fortalecendo a aproximação com a modalidade.",
    images: [
      {
        src: "/images/site/clinica-cristal-rocha-registro.jpeg",
        alt: "Cristal Rocha e representante do Instituto Gomes Basquete durante clínica de basquete 3x3",
      },
      {
        src: "/images/site/clinica-cristal-rocha-quadra.jpeg",
        alt: "Cristal Rocha com bola de basquete ao lado de representante do Instituto durante a clínica",
      },
      {
        src: "/images/site/clinica-cristal-rocha-encontro.jpeg",
        alt: "Cristal Rocha conversando com representante do Instituto durante a clínica de basquete",
      },
    ],
  },
  {
    period: "Reportagem da SporTV",
    title: "Reportagem da SporTV no Clube Paulistano com o atleta Yago",
    description:
      "Os atletas do Instituto participaram de uma gravação da SporTV no Clube Paulistano, em um encontro em quadra com o atleta Yago.",
    images: [
      {
        src: "/images/site/sportv-paulistano-entrevista-yago.jpeg",
        alt: "Atleta Yago sendo entrevistado pela SporTV ao lado de jovens do Instituto Gomes Basquete",
      },
      {
        src: "/images/site/sportv-paulistano-atletas-igb.jpeg",
        alt: "Dois atletas do Instituto Gomes Basquete na quadra do Clube Paulistano",
      },
      {
        src: "/images/site/sportv-paulistano-gravacao-equipe.jpeg",
        alt: "Equipe da SporTV gravando uma reportagem com os atletas do Instituto Gomes Basquete",
      },
      {
        src: "/images/site/sportv-paulistano-equipe-quadra.jpeg",
        alt: "Atletas do Instituto Gomes Basquete reunidos na quadra do Clube Paulistano",
      },
      {
        src: "/images/site/sportv-paulistano-yago-orientacao.jpeg",
        alt: "Atleta Yago orientando os jovens do Instituto Gomes Basquete em quadra",
      },
      {
        src: "/images/site/sportv-paulistano-yago-conversa.jpeg",
        alt: "Yago conversando com os atletas do Instituto Gomes Basquete no Clube Paulistano",
      },
      {
        src: "/images/site/sportv-paulistano-bastidores-gravacao.jpeg",
        alt: "Atletas do Instituto Gomes Basquete durante gravação da SporTV no Clube Paulistano",
      },
      {
        src: "/images/site/sportv-paulistano-reportagem-atletas.jpeg",
        alt: "Jovens do Instituto Gomes Basquete acompanhando a reportagem com o atleta Yago",
      },
    ],
  },
  {
    period: "NBA 75 anos",
    title: "Evento em comemoração ao 75º aniversário da NBA",
    description:
      "Um encontro especial em comemoração aos 75 anos da NBA, com atletas do Instituto em quadra para praticar drible, fundamentos e integração por meio do basquete.",
    images: [
      {
        src: "/images/site/nba-75-evento-quadra.jpeg",
        alt: "Atletas do Instituto Gomes Basquete praticando drible em quadra durante evento dos 75 anos da NBA",
      },
      {
        src: "/images/site/nba-75-circuito-drible.jpeg",
        alt: "Jovens do Instituto Gomes Basquete em circuito de drible no evento comemorativo dos 75 anos da NBA",
      },
    ],
  },
  {
    period: "Clínica de basquete",
    title: "Clínica com o professor Dante de Rose",
    description:
      "Um encontro de formação esportiva com crianças e adolescentes do Instituto, unindo fundamentos do basquete, convivência e referência técnica dentro da quadra.",
    images: [
      {
        src: "/images/site/clinica-dante-grupo-jovens.jpeg",
        alt: "Professor Dante de Rose, Maurício Gomes e jovens do Instituto Gomes Basquete reunidos após clínica de basquete",
      },
      {
        src: "/images/site/clinica-dante-roda.jpeg",
        alt: "Crianças e adolescentes em roda de treino durante clínica de basquete",
      },
      {
        src: "/images/site/clinica-dante-drible.jpeg",
        alt: "Atletas do Instituto praticando drible durante clínica de basquete",
      },
      {
        src: "/images/site/clinica-dante-acao.jpeg",
        alt: "Crianças em atividade durante clínica de basquete do Instituto Gomes Basquete",
      },
      {
        src: "/images/site/clinica-dante-grupo-criancas.jpeg",
        alt: "Professor Dante de Rose com crianças do Instituto Gomes Basquete",
      },
      {
        src: "/images/site/clinica-dante-quadra.jpeg",
        alt: "Atletas participando de atividade na quadra durante a clínica de basquete",
      },
    ],
  },
  {
    period: "Registros antigos",
    title: "ALL Star Game IGB",
    description:
      "Um evento marcante da história do Instituto, com atletas em quadra, momentos de treino, orientação e fotos de equipe.",
    images: [
      {
        src: "/images/site/all-star-grupo-geral.jpeg",
        alt: "Atletas do Instituto Gomes Basquete reunidos no ALL Star Game IGB",
      },
      {
        src: "/images/site/all-star-equipe-branca.jpeg",
        alt: "Equipe de atletas em uniforme branco no ALL Star Game IGB",
      },
      {
        src: "/images/site/all-star-drible-treino.jpeg",
        alt: "Atletas em exercício de drible durante treino antigo do instituto",
      },
      {
        src: "/images/site/all-star-equipe-laranja.jpeg",
        alt: "Atletas em uniforme laranja em foto de equipe no ALL Star Game IGB",
      },
      {
        src: "/images/site/all-star-banco-atletas.jpeg",
        alt: "Atletas sentados na lateral da quadra aguardando o treino",
      },
      {
        src: "/images/site/all-star-arremesso.jpeg",
        alt: "Atleta participando de dinâmica de arremesso no ALL Star Game IGB",
      },
    ],
  },
]

export const historicalGallery = [
  {
    src: "/images/site/reportagem-sbt-foto-grupo.jpeg",
    alt: "Atletas do Instituto Gomes Basquete reunidos com a repórter do SBT",
    caption: "Reportagem do SBT",
  },
  {
    src: "/images/site/reportagem-sbt-entrevista.jpeg",
    alt: "Repórter do SBT entrevistando representante do Instituto Gomes Basquete",
    caption: "Entrevista para o SBT",
  },
  {
    src: "/images/site/reportagem-sbt-gravacao-quadra.jpeg",
    alt: "Equipe de reportagem acompanhando os atletas do Instituto em quadra",
    caption: "Gravação em quadra",
  },
  {
    src: "/images/site/reportagem-sbt-atleta-arremesso.jpeg",
    alt: "Atleta do Instituto realizando arremesso durante atividade acompanhada pelo SBT",
    caption: "Atividade com os atletas",
  },
  {
    src: "/images/site/reportagem-sbt-atividade-quadra.jpeg",
    alt: "Jovens do Instituto participando de exercício de basquete durante a reportagem",
    caption: "Fundamentos em quadra",
  },
  {
    src: "/images/site/reportagem-sbt-orientacao-equipe.jpeg",
    alt: "Atletas do Instituto reunidos para orientação durante a reportagem do SBT",
    caption: "Orientação da equipe",
  },
  {
    src: "/images/site/reportagem-sbt-atletas-treino.jpeg",
    alt: "Atletas do Instituto Gomes Basquete posicionados para atividade de treino",
    caption: "Treino acompanhado pelo SBT",
  },
  {
    src: "/images/site/reportagem-sbt-bastidores-grupo.jpeg",
    alt: "Atletas e equipe reunidos nos bastidores da reportagem do SBT",
    caption: "Bastidores da reportagem",
  },
  {
    src: "/images/site/evento-nba-pacaembu-quadra.jpeg",
    alt: "Atletas do Instituto Gomes Basquete em quadra durante evento da NBA no Pacaembu",
    caption: "Evento da NBA no Pacaembu",
  },
  {
    src: "/images/site/evento-nba-pacaembu-grupo.jpeg",
    alt: "Jovens do Instituto Gomes Basquete reunidos durante evento da NBA",
    caption: "Experiência em quadra",
  },
  {
    src: "/images/site/evento-nba-pacaembu-atletas.jpeg",
    alt: "Atletas do Instituto participando de atividade orientada no evento da NBA no Pacaembu",
    caption: "Atletas no Pacaembu",
  },
  {
    src: "/images/site/clinica-cristal-rocha-registro.jpeg",
    alt: "Cristal Rocha e representante do Instituto Gomes Basquete durante clínica de basquete 3x3",
    caption: "Clínica com Cristal Rocha",
  },
  {
    src: "/images/site/clinica-cristal-rocha-quadra.jpeg",
    alt: "Cristal Rocha segurando uma bola de basquete durante a clínica com jovens do Instituto",
    caption: "Basquete 3x3 em quadra",
  },
  {
    src: "/images/site/clinica-cristal-rocha-encontro.jpeg",
    alt: "Cristal Rocha conversando com representante do Instituto durante a clínica de basquete",
    caption: "Encontro com Cristal Rocha",
  },
  {
    src: "/images/site/sportv-paulistano-entrevista-yago.jpeg",
    alt: "Atleta Yago sendo entrevistado pela SporTV com jovens do Instituto Gomes Basquete",
    caption: "Reportagem da SporTV",
  },
  {
    src: "/images/site/sportv-paulistano-atletas-igb.jpeg",
    alt: "Dois atletas do Instituto Gomes Basquete no Clube Paulistano",
    caption: "Atletas do IGB no Paulistano",
  },
  {
    src: "/images/site/sportv-paulistano-gravacao-equipe.jpeg",
    alt: "Equipe da SporTV gravando uma reportagem com os atletas do Instituto Gomes Basquete",
    caption: "Gravação com os atletas",
  },
  {
    src: "/images/site/sportv-paulistano-equipe-quadra.jpeg",
    alt: "Atletas do Instituto Gomes Basquete reunidos na quadra do Clube Paulistano",
    caption: "Equipe em quadra",
  },
  {
    src: "/images/site/sportv-paulistano-yago-orientacao.jpeg",
    alt: "Atleta Yago orientando os jovens do Instituto Gomes Basquete em quadra",
    caption: "Orientação com Yago",
  },
  {
    src: "/images/site/sportv-paulistano-yago-conversa.jpeg",
    alt: "Yago conversando com os atletas do Instituto Gomes Basquete no Clube Paulistano",
    caption: "Conversa em quadra",
  },
  {
    src: "/images/site/sportv-paulistano-bastidores-gravacao.jpeg",
    alt: "Atletas do Instituto Gomes Basquete durante gravação da SporTV no Clube Paulistano",
    caption: "Bastidores da reportagem",
  },
  {
    src: "/images/site/sportv-paulistano-reportagem-atletas.jpeg",
    alt: "Jovens do Instituto Gomes Basquete acompanhando a reportagem com o atleta Yago",
    caption: "Encontro com Yago",
  },
  {
    src: "/images/site/nba-75-evento-quadra.jpeg",
    alt: "Atletas em atividade de fundamentos durante evento comemorativo dos 75 anos da NBA",
    caption: "Evento NBA 75 anos",
  },
  {
    src: "/images/site/nba-75-circuito-drible.jpeg",
    alt: "Atletas do Instituto participando de circuito de drible no evento dos 75 anos da NBA",
    caption: "Circuito de fundamentos",
  },
  {
    src: "/images/site/clinica-dante-acao.jpeg",
    alt: "Crianças em atividade durante clínica de basquete do Instituto Gomes Basquete",
    caption: "Clínica em movimento",
  },
  {
    src: "/images/site/clinica-dante-grupo-criancas.jpeg",
    alt: "Professor Dante de Rose com crianças do Instituto Gomes Basquete",
    caption: "Professor Dante de Rose",
  },
  {
    src: "/images/site/clinica-dante-roda.jpeg",
    alt: "Treino coletivo durante clínica de basquete",
    caption: "Treino coletivo",
  },
  {
    src: "/images/site/clinica-dante-quadra.jpeg",
    alt: "Atletas participando de atividade na quadra",
    caption: "Fundamentos em quadra",
  },
  {
    src: "/images/site/all-star-grupo-geral.jpeg",
    alt: "Grupo de atletas reunidos no ALL Star Game IGB",
    caption: "Grupo reunido",
  },
  {
    src: "/images/site/all-star-equipe-branca.jpeg",
    alt: "Atletas do instituto em uniforme branco com treinador",
    caption: "Equipe e treinador",
  },
  {
    src: "/images/site/all-star-equipe-laranja.jpeg",
    alt: "Atletas em uniforme laranja em foto de equipe",
    caption: "Foto de equipe",
  },
  {
    src: "/images/site/all-star-banco-atletas.jpeg",
    alt: "Atletas sentados na lateral da quadra aguardando o treino",
    caption: "Bastidor da quadra",
  },
  {
    src: "/images/site/all-star-arremesso.jpeg",
    alt: "Atleta apontando em atividade com bolas durante o ALL Star Game IGB",
    caption: "Dinâmica do evento",
  },
  {
    src: "/images/site/all-star-drible-treino.jpeg",
    alt: "Atletas em movimento durante exercício de drible",
    caption: "Treino em movimento",
  },
]

export const communityFeedback = [
  {
    title: "Comportamento e disciplina",
    description:
      "Relatos de pais sobre evolução na rotina, responsabilidade e convivência das crianças.",
  },
  {
    title: "Confiança e pertencimento",
    description:
      "Depoimentos sobre acolhimento, autoestima e vínculo positivo com o esporte.",
  },
  {
    title: "Impacto na família",
    description:
      "Mensagens enviadas à coordenação sobre mudanças percebidas dentro e fora da quadra.",
  },
]

export const contactChannels = [
  {
    title: "WhatsApp",
    description: "Canal rápido para informações sobre aulas e participação.",
    href: whatsappUrl,
    icon: FaWhatsapp,
  },
  {
    title: "E-mail",
    description: "Canal para parcerias, feedbacks, imprensa e retorno institucional.",
    href: `mailto:${email}`,
    icon: Mail,
  },
  {
    title: "Endereço",
    description: address,
    href: mapsSearchUrl,
    icon: MapPin,
  },
]

export const scheduleRows = [
  {
    title: "Basquete",
    description: "Treinos gerais, Sub-12, Sub-16 e Master masculino.",
    time: "Segundas, quartas, sextas e sábados",
    icon: CalendarDays,
  },
  {
    title: "Ginástica funcional",
    description: "Mobilidade, força, equilíbrio e condicionamento físico.",
    time: "Segundas e sextas, 8h às 9h",
    icon: CalendarDays,
  },
  {
    title: "Futsal",
    description: "Duas turmas consecutivas para prática coletiva.",
    time: "Terças e quintas, 18h30 às 20h30",
    icon: CalendarDays,
  },
  {
    title: "Xadrez",
    description: "Raciocínio, estratégia e foco para complementar o esporte.",
    time: "Sextas, 14h às 16h",
    icon: CalendarDays,
  },
]
