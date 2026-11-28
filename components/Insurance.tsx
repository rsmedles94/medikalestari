"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const PARTNERS_DATA = [
  { id: 1, name: "BPJS Kesehatan", image: "/images/awards/bpjs.png" },
  {
    id: 2,
    name: "BPJS Ketenagakerjaan",
    image: "/images/awards/bpjamsostek.png",
  },
  {
    id: 3,
    name: "Takaful Keluarga",
    image: "/images/awards/tafakurkeluarga.png",
  },
  { id: 4, name: "Jasa Raharja", image: "/images/awards/jasaraharja.png" },
  { id: 5, name: "Sinar Mas", image: "/images/awards/sinarmas.png" },
  { id: 6, name: "BRI Life", image: "/images/awards/brilife.png" },
  { id: 7, name: "Adira Insurance", image: "/images/awards/adira.png" },
  { id: 8, name: "FWD Insurance", image: "/images/awards/fwd.webp" },
  { id: 9, name: "Allianz", image: "/images/awards/allianz.jpeg" },
  { id: 10, name: "Fullerton Health", image: "/images/awards/fullerton.jpeg" },
  { id: 11, name: "Asuransi ACA", image: "/images/awards/aca.jpeg" },
  { id: 12, name: "AA International", image: "/images/awards/aa.png" },
  { id: 13, name: "Mega Insurance", image: "/images/awards/mega.png" },
  { id: 14, name: "Lippo Insurance", image: "/images/awards/lippo.jpeg" },
  { id: 15, name: "MSIG", image: "/images/awards/msig.png" },
  { id: 16, name: "Great Eastern", image: "/images/awards/greateastern.jpeg" },
  { id: 17, name: "Prudential", image: "/images/awards/prudential.jpeg" },
  { id: 18, name: "BCA", image: "/images/awards/bca.png" },
  { id: 19, name: "Meditap", image: "/images/awards/meditap.png" },
  { id: 20, name: "Pacific Cross", image: "/images/awards/pacificcross.png" },
  { id: 21, name: "Zurich", image: "/images/awards/zurich.png" },
  { id: 22, name: "AIA", image: "/images/awards/aia.jpeg" },
  { id: 23, name: "Asuransi MAG", image: "/images/awards/mag.png" },
  { id: 24, name: "CAR Life", image: "/images/awards/carlife.webp" },
  { id: 25, name: "AdMedika", image: "/images/awards/admedika.png" },
  { id: 26, name: "Alodokter", image: "/images/awards/alodokter.jpeg" },
  { id: 27, name: "OCBC", image: "/images/awards/ocbc.png" },
];

type Partner = (typeof PARTNERS_DATA)[number];

const PARTNERS_PER_PAGE = 4;
const PARTNER_COLUMNS = 2;

const PARTNER_PAGES = Array.from(
  { length: Math.ceil(PARTNERS_DATA.length / PARTNERS_PER_PAGE) },
  (_, page) =>
    PARTNERS_DATA.slice(
      page * PARTNERS_PER_PAGE,
      (page + 1) * PARTNERS_PER_PAGE,
    ),
);

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;
const REVEAL_VIEWPORT = { once: true, margin: "-80px" } as const;

const partnerCardVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.85, filter: "blur(8px)" },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      y: { type: "spring", stiffness: 200, damping: 18, mass: 0.9, delay },
      scale: { type: "spring", stiffness: 200, damping: 18, mass: 0.9, delay },
      opacity: { duration: 0.5, delay },
      filter: { duration: 0.6, delay },
    },
  }),
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
}

function Reveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 28,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.7, delay, ease: REVEAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface SliderDotsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}

function SliderDots({ count, activeIndex, onSelect }: SliderDotsProps) {
  return (
    <nav
      aria-label="Halaman mitra"
      className="flex min-h-9 items-center justify-center gap-4"
    >
      {Array.from({ length: count }, (_, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(index)}
            className="relative flex h-8 w-8 cursor-pointer items-center justify-center focus:outline-none"
            aria-label={`Halaman mitra ${index + 1}`}
            aria-current={isActive ? "true" : undefined}
          >
            <motion.span
              animate={{ backgroundColor: isActive ? "#ffffff" : "#3D8ECB" }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute z-10 h-5 w-5 rounded-full"
            />
            <motion.span
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{
                scale: isActive ? 1 : 0.4,
                opacity: isActive ? 1 : 0,
              }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="pointer-events-none absolute z-0 h-9 w-9 origin-center rounded-full border-[5px] border-[#3D8ECB] bg-[#3D8ECB]"
            />
          </button>
        );
      })}
    </nav>
  );
}

interface PartnerCardProps {
  partner: Partner;
  index: number;
  isVisible: boolean;
  isFocusable: boolean;
  isInstant: boolean;
}

function PartnerCard({
  partner,
  index,
  isVisible,
  isFocusable,
  isInstant,
}: PartnerCardProps) {
  const row = Math.floor(index / PARTNER_COLUMNS);
  const column = index % PARTNER_COLUMNS;

  return (
    <motion.li
      className="aspect-[9/8]"
      variants={partnerCardVariants}
      custom={(row + column) * 0.09}
      initial={isInstant ? false : "hidden"}
      animate={isVisible ? "visible" : "hidden"}
    >
      <figure
        tabIndex={isFocusable ? 0 : -1}
        className="group relative h-full w-full overflow-hidden border-2 border-[#003f88] bg-white outline-none focus-visible:border-[#f4cf3d]"
      >
        <div className="absolute inset-y-0 left-[22%] right-0 transition-all duration-500 ease-out group-hover:left-0 group-focus:left-0 motion-reduce:transition-none">
          <Image
            src={partner.image}
            alt={`Logo ${partner.name}`}
            fill
            sizes="(min-width: 1024px) 250px, 50vw"
            className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-110 group-focus:scale-110 motion-reduce:transition-none md:p-5"
          />
        </div>

        <figcaption className="absolute inset-y-0 left-0 flex w-[22%] items-center justify-center bg-[#003f88] transition-all duration-500 ease-out group-hover:-translate-x-full group-hover:opacity-0 group-focus:-translate-x-full group-focus:opacity-0 motion-reduce:transition-none">
          <span className="max-h-[92%] rotate-180 text-center text-[10px] font-bold uppercase leading-tight tracking-wide text-white [writing-mode:vertical-rl] md:text-sm md:leading-tight">
            {partner.name}
          </span>
        </figcaption>
      </figure>
    </motion.li>
  );
}

function PartnerSlider() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, {
    once: true,
    margin: "0px 0px -80px 0px",
  });
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [seenPages, setSeenPages] = useState<number[]>([0]);

  const [sliderRef, sliderInstance] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    slides: { perView: 1 },
    slideChanged(slider) {
      const page = slider.track.details.rel;
      setActiveIndex(page);
      setSeenPages((pages) =>
        pages.includes(page) ? pages : [...pages, page],
      );
    },
  });

  return (
    <div
      ref={wrapperRef}
      className="flex w-full flex-col overflow-hidden lg:pt-[68px]"
    >
      <div ref={sliderRef} className="keen-slider w-full">
        {PARTNER_PAGES.map((partners, page) => (
          <ul
            key={partners[0].id}
            className="keen-slider__slide grid grid-cols-2 content-start gap-3 p-1 md:gap-4"
          >
            {partners.map((partner, index) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                index={index}
                isVisible={
                  !!reduceMotion || (isInView && seenPages.includes(page))
                }
                isFocusable={page === activeIndex}
                isInstant={!!reduceMotion}
              />
            ))}
          </ul>
        ))}
      </div>

      <Reveal delay={0.4} className="mt-8">
        <SliderDots
          count={PARTNER_PAGES.length}
          activeIndex={activeIndex}
          onSelect={(index) => sliderInstance.current?.moveToIdx(index)}
        />
      </Reveal>
    </div>
  );
}

function PartnerDescription() {
  return (
    <>
      <Reveal x={32} y={0}>
        <h2
          id="insurance-heading"
          className="text-xl font-bold uppercase leading-snug md:text-2xl"
        >
          Terhubung dengan Berbagai Mitra Layanan Kesehatan
        </h2>
        <span
          aria-hidden="true"
          className="mb-6 mt-4 block h-1 w-full bg-none"
        />
      </Reveal>

      <Reveal x={32} y={0} delay={0.1}>
        <p className="mb-3 text-justify text-sm leading-relaxed md:text-base">
          RS Medika Lestari bekerja sama dengan sejumlah perusahaan dan penyedia
          asuransi untuk memudahkan pasien mendapatkan layanan kesehatan sesuai
          dengan kebutuhan mereka. Kerja sama ini juga membantu pasien
          mengetahui pilihan layanan yang tersedia melalui mitra yang telah
          bekerja sama dengan rumah sakit.
        </p>
      </Reveal>

      <Reveal x={32} y={0} delay={0.2}>
        <p className="mb-8 text-justify text-sm leading-relaxed md:text-base">
          Setiap mitra memiliki ketentuan terkait penjaminan biaya dan
          administrasi yang perlu diperhatikan sebelum pasien menjalani
          perawatan. Karena itu, pasien dapat memperoleh informasi mengenai
          cakupan layanan dan persyaratan yang berlaku agar proses pelayanan
          berjalan lebih lancar.
        </p>
      </Reveal>

      <Reveal x={32} y={0} delay={0.3}>
        <Link
          href="/tentang-kami"
          className="inline-block text-xs font-semibold text-white underline-offset-4 transition-colors duration-700 hover:text-[#e67e22] hover:underline md:text-sm"
        >
          <span aria-hidden="true">→</span> Kenali Kami Lebih Dekat
        </Link>
      </Reveal>
    </>
  );
}

export default function Insurance() {
  return (
    <section
      aria-labelledby="insurance-heading"
      className="w-full overflow-hidden bg-[#f5f5f5] px-4 pb-15 pt-15 antialiased sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1116px] grid-cols-1 shadow-md lg:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-center bg-[#003f88] px-6 py-12 text-white md:px-10 lg:order-2 lg:px-16">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 h-9 w-9 -translate-x-1/2 translate-y-1/2 rotate-45 bg-[#003f88] lg:bottom-auto lg:left-0 lg:top-1/2 lg:-translate-y-1/2"
          />
          <PartnerDescription />
        </div>

        <div className="flex min-w-0 flex-col justify-center bg-white px-4 py-12 md:px-10 lg:order-1 lg:px-12">
          <PartnerSlider />
        </div>
      </div>
    </section>
  );
}
