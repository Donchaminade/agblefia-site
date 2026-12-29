import { Reveal, SectionHeading } from "./Reveal";

const PHOTOS = [
  {
    src: "/img/semis-au-togo.webp",
    alt: "Deux agriculteurs sèment à la main sur une parcelle labourée en billons, au Togo",
    caption: "Semis manuel au Togo",
    w: 820,
    h: 1093,
    span: "col-span-2 row-span-2 md:col-span-2 md:row-span-2",
  },
  {
    src: "/img/champ-de-mais.webp",
    alt: "Agriculteur marchant dans un champ de maïs",
    caption: "Champ de maïs",
    w: 1100,
    h: 733,
    span: "",
  },
  {
    src: "/img/recolte-igname.webp",
    alt: "Femme récoltant des ignames dans une exploitation rurale",
    caption: "Récolte de l'igname",
    w: 1100,
    h: 923,
    span: "",
  },
  {
    src: "/img/preparation-du-sol.webp",
    alt: "Agriculteurs préparant le sol à la houe dans un champ",
    caption: "Préparation du sol",
    w: 1200,
    h: 800,
    span: "",
  },
  {
    src: "/img/recolte-au-champ.webp",
    alt: "Agricultrice penchée sur ses plants pendant la récolte",
    caption: "Récolte au champ",
    w: 1200,
    h: 800,
    span: "",
  },
  {
    src: "/img/champs-agou-togo.webp",
    alt: "Champs cultivés au pied des collines boisées d'Agou, au Togo",
    caption: "Champs à Agou",
    w: 1400,
    h: 1054,
    span: "col-span-2",
  },
  {
    src: "/img/agriculteur-champ-de-mais.webp",
    alt: "Agriculteur assis au milieu d'un champ de maïs",
    caption: "Au milieu du maïs",
    w: 900,
    h: 1350,
    span: "",
  },
  {
    src: "/img/entretien-des-cultures.webp",
    alt: "Agriculteurs entretenant leurs cultures dans un champ",
    caption: "Entretien des cultures",
    w: 1200,
    h: 800,
    span: "",
  },
  {
    src: "/img/champ-manioc-togo.webp",
    alt: "Champ de manioc sous un ciel nuageux, au Togo",
    caption: "Champ de manioc",
    w: 1000,
    h: 750,
    span: "col-span-2 md:col-span-1",
  },
];

export function Gallery() {
  return (
    <section id="galerie" aria-labelledby="titre-galerie" className="bg-white py-16 sm:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          id="titre-galerie"
          eyebrow="Galerie"
          title="Au cœur des champs,"
          accent="du semis à la récolte"
          text="Des images du travail de la terre et des cultures qui font le quotidien des agriculteurs."
        />
        <Reveal className="mt-8 sm:mt-12">
          <ul className="grid auto-rows-[150px] grid-cols-2 gap-2 sm:auto-rows-[200px] sm:gap-3 md:auto-rows-[210px] md:grid-cols-4 lg:auto-rows-[240px]">
            {PHOTOS.map((ph) => (
              <li key={ph.src} className={`relative overflow-hidden rounded-[16px] border border-line bg-surface sm:rounded-[20px] ${ph.span}`}>
                <img
                  src={ph.src}
                  alt={ph.alt}
                  width={ph.w}
                  height={ph.h}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-full bg-white px-[10px] py-1 text-[12px] font-bold text-ink sm:bottom-3 sm:left-3 sm:text-[13px]">
                  {ph.caption}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
