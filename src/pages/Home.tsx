import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  CloudSun,
  Languages,
  Mic,
  Smartphone,
  Sprout,
  WifiOff,
} from "lucide-react";
import { Reveal, SectionHeading, staggerParent, useCardVariants } from "../components/Reveal";
import { AdviceScreen, AdvisorScreen, CampaignScreen, Phone, WeatherScreen } from "../components/Phones";
import { WeatherSection } from "../components/WeatherSection";
import { Gallery } from "../components/Gallery";
import { CropCalendar } from "../components/CropCalendar";
import { AudioPlayer, UnavailableAudio } from "../components/AudioDemo";
import { WaitlistForm } from "../components/WaitlistForm";

const FEATURES = [
  {
    Icon: CloudSun,
    title: "Météo de votre champ",
    text: "Votre position GPS ou une ville du Togo : conditions actuelles, prochaines heures, 7 jours et alertes météo sur votre téléphone.",
  },
  {
    Icon: Sprout,
    title: "Conseils liés à vos cultures",
    text: "Semis, traitements, irrigation : des conseils agricoles qui tiennent compte de la météo et des cultures que vous avez choisies.",
  },
  {
    Icon: CalendarDays,
    title: "Suivi des campagnes",
    text: "Enregistrez vos cultures de la saison et suivez leur avancement et leurs stades de croissance, avec la variété, la surface et vos notes.",
  },
  {
    Icon: Mic,
    title: "Conseiller IA multilingue",
    text: "Posez vos questions par écrit ou au micro, et écoutez les réponses. En français, en éwé ou en kabiyè.",
  },
  {
    Icon: WifiOff,
    title: "Conseils lisibles hors ligne",
    text: "Recherchez une fiche pratique, filtrez par culture ou par « mes cultures », et relisez-la hors ligne grâce aux images en cache.",
  },
  {
    Icon: Bell,
    title: "Alertes météo",
    text: "Recevez une notification sur le téléphone quand une alerte météo concerne votre lieu, pour protéger vos parcelles à temps.",
  },
];

const STEPS = [
  {
    title: "Créez votre compte",
    text: "Inscription en 3 étapes : votre identité, vos cultures, puis un mot de passe. Votre numéro est vérifié par un code SMS.",
  },
  {
    title: "Choisissez votre lieu",
    text: "Utilisez la position GPS du téléphone ou choisissez une ville du Togo pour obtenir la météo de votre champ.",
  },
  {
    title: "Suivez votre saison",
    text: "Consultez la météo et les alertes, suivez vos campagnes et posez vos questions au conseiller, dans votre langue.",
  },
];

const LANGUAGES = [
  {
    name: "Français",
    greeting: "Bonjour ! Je suis votre conseiller AGBLEFIA. Posez votre question ou appuyez sur le micro.",
  },
  {
    name: "Éwé",
    greeting: "Ŋdi! Nye nye AGBLEFIA nutinyaɖola. Bia asɔme alo zi micro ɖe.",
  },
  {
    name: "Kabiyè",
    greeting: "Wéé! Mɛn AGBLEFIA cɔlɔm. Yɔɔdʋ alɩna micro.",
  },
];

const CROPS = [
  "Maïs",
  "Sorgho",
  "Mil",
  "Riz",
  "Manioc",
  "Igname",
  "Soja",
  "Niébé",
  "Arachide",
  "Tomate",
  "Gombo",
  "Ananas",
  "Cacao",
  "Café",
  "Coton",
];

const FAQ = [
  {
    q: "Quand AGBLEFIA sera-t-elle disponible ?",
    a: "L'application est en cours de publication sur Google Play. Elle sera disponible sur Android. Revenez sur cette page pour le lien de téléchargement.",
  },
  {
    q: "Comment créer mon compte ?",
    a: "L'inscription se fait en 3 étapes : votre identité, vos cultures, puis un mot de passe. Votre numéro de téléphone est ensuite vérifié par un code reçu par SMS.",
  },
  {
    q: "Dans quelles langues puis-je parler au conseiller ?",
    a: "En français, en éwé et en kabiyè. Vous pouvez écrire votre question ou la dicter au micro, puis écouter la réponse.",
  },
  {
    q: "Comment l'application connaît-elle la météo de mon champ ?",
    a: "À partir de la position GPS du téléphone ou d'une ville du Togo que vous choisissez. Vous voyez les conditions actuelles, les prochaines heures, les 7 prochains jours et les alertes.",
  },
  {
    q: "Puis-je lire les conseils sans connexion ?",
    a: "Oui. Les fiches de conseils déjà consultées restent lisibles hors ligne, avec leurs images gardées en cache.",
  },
  {
    q: "Que puis-je suivre dans une campagne ?",
    a: "L'avancement de la culture et ses stades de croissance, la variété (la date de fin est proposée selon son cycle), la surface et vos notes.",
  },
  {
    q: "L'application est-elle payante ?",
    a: "AGBLEFIA ne propose pas d'achats dans l'application.",
  },
  {
    q: "Comment sont utilisées mes données ?",
    a: "Vos données servent à faire fonctionner l'application : compte, météo de votre lieu, campagnes et conseiller. Elles ne sont pas revendues. Le détail est dans la politique de confidentialité.",
  },
];

function Hero() {
  const reduce = useReducedMotion();
  const item = (i: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" as const, delay: reduce ? 0 : i * 0.1 },
  });

  return (
    <section id="accueil" className="relative overflow-hidden bg-white pb-10 pt-[80px] sm:pb-16 sm:pt-[104px] lg:pb-28 lg:pt-[148px]">
      <div className="container-x grid items-center gap-6 sm:gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="min-w-0 max-w-xl">
          <motion.p {...item(0)} className="eyebrow eyebrow-wrap">
            Application mobile · Togo
          </motion.p>
          <motion.h1
            {...item(1)}
            className="mt-3 text-[32px] font-bold leading-[1.06] tracking-[-0.025em] text-ink sm:mt-4 sm:text-[50px] lg:mt-5 lg:text-[62px]"
          >
            La météo de votre champ, et les bons{" "}
            <span className="relative inline-block text-brand-deep">
              conseils
              <span className="absolute -bottom-1 left-0 h-[5px] w-full rounded-full bg-accent sm:h-[7px]" aria-hidden="true" />
            </span>
            .
          </motion.h1>
          <motion.p {...item(2)} className="mt-4 text-[15px] leading-[1.45] text-body sm:mt-7 sm:text-[19px] sm:leading-relaxed">
            <span className="sm:hidden">Météo de votre lieu, conseils adaptés à vos cultures et suivi de vos campagnes, en français, en éwé ou en kabiyè.</span>
            <span className="hidden sm:inline">Prévisions et alertes météo de votre lieu, conseils agricoles adaptés à vos cultures, suivi de vos campagnes et un conseiller en français, en éwé ou en kabiyè.</span>
          </motion.p>
          <motion.div {...item(3)} className="mt-4 grid grid-cols-1 gap-2 min-[350px]:grid-cols-[1.03fr_1fr] sm:mt-8 sm:flex sm:items-center sm:gap-3">
            <a
              href="#telecharger"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-deep px-[6px] py-[12px] text-[13px] font-bold text-white sm:px-6 sm:py-[14px] sm:text-[16px] transition-colors hover:bg-ink"
            >
              <Smartphone size={18} className="hidden sm:block" aria-hidden="true" />
              Bientôt sur Google Play
            </a>
            <a
              href="#meteo"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-[6px] py-[11px] text-[13px] font-bold text-ink sm:px-6 sm:py-[13px] sm:text-[16px] transition-colors hover:border-ink"
            >
              Voir la météo en direct
              <ArrowRight size={18} className="hidden sm:block" aria-hidden="true" />
            </a>
          </motion.div>
          <motion.ul {...item(4)} className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[14px] text-body sm:mt-8 sm:gap-x-5 sm:text-[15px]">
            {["Français, éwé, kabiyè", "Conseils hors ligne", "Inscription par SMS"].map((t) => (
              <li key={t} className="inline-flex items-center gap-[6px] whitespace-nowrap">
                <Check size={16} className="text-brand-dark" aria-hidden="true" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: reduce ? 0 : 0.2 }}
          className="relative mx-auto w-full min-w-0 max-w-[460px] sm:pt-12 lg:max-w-none lg:pt-0"
        >
          {/* Photo entièrement visible, téléphone posé devant, sans débordement. */}
          <div className="absolute bottom-0 left-[28%] right-0 top-5 overflow-hidden rounded-[22px] bg-surface sm:relative sm:inset-auto sm:ml-[26%] sm:aspect-[4/5] sm:rounded-[28px] lg:ml-auto lg:w-[76%] lg:rounded-[32px]">
            <img
              src="/img/semis-au-togo.webp"
              alt="Deux agriculteurs sèment à la main sur une parcelle labourée en billons, au Togo"
              width={820}
              height={1093}
              className="h-full w-full object-cover object-[50%_60%]"
              fetchPriority="high"
            />
          </div>
          <div className="relative mb-3 w-[57%] min-w-[176px] max-w-[210px] sm:absolute sm:min-w-0 sm:bottom-4 sm:left-0 sm:mb-0 sm:w-[50%] sm:max-w-[250px] lg:bottom-6 lg:max-w-[280px]">
            <Phone compact label="Aperçu de l'écran Météo de l'application AGBLEFIA">
              <WeatherScreen compact />
            </Phone>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  const card = useCardVariants();
  return (
    <section id="fonctionnalites" aria-labelledby="titre-fonctionnalites" className="bg-surface py-16 sm:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="titre-fonctionnalites"
          eyebrow="Fonctionnalités"
          title="Tout ce qu'il faut pour suivre"
          accent="votre saison"
          text="Une seule application pour la météo, les conseils, les campagnes et vos questions au quotidien."
        />
        <Reveal className="mt-8 grid grid-cols-2 gap-2 sm:mt-12 sm:gap-3 lg:grid-cols-3">
          {[
            {
              src: "/img/champ-de-mais.webp",
              alt: "Agriculteur marchant dans un champ de maïs",
              label: "Champs de maïs",
            },
            {
              src: "/img/recolte-igname.webp",
              alt: "Femme récoltant des ignames dans une exploitation rurale",
              label: "Récolte d'igname",
            },
            {
              src: "/img/champs-agou-togo.webp",
              alt: "Champs cultivés au pied des collines boisées d'Agou, au Togo",
              label: "Partout au Togo",
            },
          ].map((ph, i) => (
            <figure
              key={ph.src}
              className={`relative m-0 overflow-hidden rounded-[16px] border border-line bg-white sm:rounded-[20px] ${
                i === 2 ? "col-span-2 aspect-[2/1] lg:col-span-1 lg:aspect-[4/3]" : "aspect-[4/3]"
              }`}
            >
              <img src={ph.src} alt={ph.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              <figcaption className="absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-full bg-white px-[10px] py-1 text-[12px] font-bold text-ink sm:bottom-3 sm:left-3 sm:text-[13px]">
                {ph.label}
              </figcaption>
            </figure>
          ))}
        </Reveal>
        <motion.ul
          className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {FEATURES.map(({ Icon, title, text }) => (
            <motion.li key={title} variants={card} className="rounded-[20px] border border-line bg-white p-6 sm:p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-brand-soft text-brand-deep">
                <Icon size={24} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[20px] font-bold leading-snug text-ink">{title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-body">{text}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function Preview() {
  const screens = [
    { label: "Météo", caption: "Météo, alertes et conseils du jour", node: <WeatherScreen /> },
    { label: "Campagnes", caption: "Avancement et stades de croissance", node: <CampaignScreen /> },
    { label: "Conseiller", caption: "Questions écrites ou au micro", node: <AdvisorScreen /> },
    { label: "Conseils", caption: "Fiches pratiques par culture", node: <AdviceScreen /> },
  ];
  return (
    <section id="apercu" aria-labelledby="titre-apercu" className="overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="titre-apercu"
          eyebrow="Aperçu"
          title="L'application,"
          accent="écran par écran"
          text="Des écrans simples, pensés pour être lus facilement sur le terrain."
        />
      </div>
      <div className="phone-carousel mt-12 lg:mt-16">
        <ul className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:mx-auto lg:grid lg:max-w-[1200px] lg:grid-cols-4 lg:gap-6 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
          {screens.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 0.08} className="w-[260px] shrink-0 snap-center sm:w-[280px] lg:w-auto">
              <Phone label={`Aperçu de l'écran ${s.label}`}>{s.node}</Phone>
              <div className="mt-5 text-center">
                <p className="text-[17px] font-bold text-ink">{s.label}</p>
                <p className="mt-1 text-[15px] text-body">{s.caption}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="container-x mt-4 text-center text-[13px] text-muted lg:hidden">Faites glisser pour voir les autres écrans</p>
      </div>
    </section>
  );
}

function HowItWorks() {
  const card = useCardVariants();
  return (
    <section id="comment-ca-marche" aria-labelledby="titre-etapes" className="bg-surface py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="titre-etapes"
          eyebrow="Comment ça marche"
          title="Trois étapes pour"
          accent="commencer"
        />
        <motion.ol
          className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {STEPS.map((s, i) => (
            <motion.li key={s.title} variants={card} className="relative rounded-[20px] border border-line bg-white p-6 sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-[16px] font-bold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-[21px] font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-body">{s.text}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

function LanguagesSection() {
  const [active, setActive] = useState(0);
  const lang = LANGUAGES[active];
  return (
    <section id="langues" aria-labelledby="titre-langues" className="bg-white py-16 sm:py-24 lg:py-28">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <SectionHeading
            align="left"
            id="titre-langues"
            eyebrow="Langues"
            title="Un conseiller qui parle"
            accent="votre langue"
            text="Choisissez le français, l'éwé ou le kabiyè. Écrivez votre question ou posez-la au micro, puis écoutez la réponse."
          />
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-3">
              {[
                { Icon: Languages, t: "Trois langues au choix : français, éwé, kabiyè" },
                { Icon: Mic, t: "Questions par écrit ou au micro" },
                { Icon: BookOpen, t: "Réponses du conseiller, à lire ou à écouter" },
              ].map(({ Icon, t }) => (
                <li key={t} className="flex items-center gap-3 text-[16px] text-ink">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-deep">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="min-w-0 rounded-[24px] border border-line bg-surface p-4 sm:p-8">
          <div role="tablist" aria-label="Langue du conseiller" className="flex gap-1 rounded-full border border-line bg-white p-1">
            {LANGUAGES.map((l, i) => (
              <button
                key={l.name}
                role="tab"
                type="button"
                id={`onglet-${i}`}
                aria-selected={active === i}
                aria-controls="panneau-langue"
                onClick={() => setActive(i)}
                className={`flex-1 whitespace-nowrap rounded-full px-2 py-[10px] text-[15px] font-bold transition-colors sm:px-3 ${
                  active === i ? "bg-brand-deep text-white" : "text-body hover:text-ink"
                }`}
              >
                {l.name}
              </button>
            ))}
          </div>
          <div
            role="tabpanel"
            id="panneau-langue"
            aria-labelledby={`onglet-${active}`}
            className="mt-5 rounded-[20px] border border-line bg-white p-5 sm:p-6"
          >
            <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-brand-deep">
              <Sprout size={16} aria-hidden="true" />
              Conseiller · {lang.name}
            </div>
            <p className="mt-4 text-[20px] leading-relaxed text-ink sm:text-[22px]" lang={active === 0 ? "fr" : active === 1 ? "ee" : "kbp"}>
              « {lang.greeting} »
            </p>
            <p className="mt-4 text-[14px] text-muted">Message d'accueil du conseiller dans l'application.</p>
            <div className="mt-4">
              {active === 0 ? (
                <AudioPlayer src="/audio/conseiller-fr.mp3" label="message d'accueil du conseiller en français" />
              ) : (
                <UnavailableAudio />
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Crops() {
  return (
    <section aria-labelledby="titre-cultures" className="border-y border-line bg-surface py-16 sm:py-20">
      <div className="container-x">
        <SectionHeading
          id="titre-cultures"
          eyebrow="Cultures"
          title="Des conseils adaptés aux cultures"
          accent="du Togo"
          text="À l'inscription, choisissez ce que vous cultivez : vos conseils et vos fiches seront adaptés."
        />
        <Reveal delay={0.1}>
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2 sm:gap-[10px]">
            {CROPS.map((c) => (
              <li key={c} className="whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 text-[15px] font-bold text-ink">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" aria-labelledby="titre-faq" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading align="left" id="titre-faq" eyebrow="FAQ" title="Questions" accent="fréquentes" />
        <Reveal className="divide-y divide-line rounded-[20px] border border-line bg-white">
          {FAQ.map((f) => (
            <details key={f.q} className="faq group px-5 sm:px-6">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-[17px] font-bold text-ink">
                {f.q}
                <ChevronDown size={20} className="faq-icon shrink-0 text-brand-deep" aria-hidden="true" />
              </summary>
              <p className="pb-5 pr-8 text-[16px] leading-relaxed text-body">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function DownloadCta() {
  return (
    <section id="telecharger" aria-labelledby="titre-telechargement" className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <Reveal className="grid items-center gap-8 rounded-[24px] bg-brand-deep px-5 py-10 text-white sm:rounded-[28px] sm:px-12 lg:grid-cols-[1.3fr_0.7fr] lg:px-16 lg:py-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[13px] font-bold uppercase tracking-[0.08em] text-accent">
              Android
            </span>
            <h2 id="titre-telechargement" className="mt-5 text-[30px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[42px]">
              AGBLEFIA arrive bientôt sur <span className="text-accent">Google Play</span>
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/85 sm:text-[17px]">
              La météo de votre champ, vos conseils et vos campagnes, dans votre poche.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <span
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 py-[14px] text-[16px] font-bold text-ink"
            >
              <Smartphone size={18} aria-hidden="true" />
              Bientôt sur Google Play
            </span>
            <a
              href="#prevenir"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-6 py-[14px] text-[16px] font-bold text-white transition-colors hover:border-white"
            >
              Me prévenir à la sortie
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <WeatherSection />
      <Gallery />
      <Preview />
      <HowItWorks />
      <CropCalendar />
      <LanguagesSection />
      <Crops />
      <Faq />
      <WaitlistForm />
      <DownloadCta />
    </>
  );
}
