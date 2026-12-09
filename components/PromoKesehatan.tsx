"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  animate,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import PromoCardSkeleton from "./PromoCardSkeleton";

const PROMO_DATA = [
  {
    id: 1,
    title: "Vaksin Influenza & Prevenar",
    description:
      "Lindungi diri dan keluarga dari virus Influenza dan bakteri Pneumonia dengan paket vaksinasi komprehensif.",
    image: "/images/promo/paket1.jpeg",
  },
  {
    id: 2,
    title: "Sirkumsisi Anak (Khitan)",
    description:
      "Layanan khitan anak dengan metode modern yang minim nyeri, proses penyembuhan cepat.",
    image: "/images/promo/paket2.jpeg",
  },
  {
    id: 3,
    title: "Skrining Batu Empedu",
    description:
      "Deteksi dini adanya batu empedu melalui pemeriksaan radiologi dan laboratorium.",
    image: "/images/promo/paket3.jpeg",
  },
  {
    id: 4,
    title: "Persalinan Bunda",
    description:
      "Wujudkan momen kelahiran buah hati yang aman dan nyaman dengan paket persalinan lengkap.",
    image: "/images/promo/paket4.jpeg",
  },
  {
    id: 5,
    title: "Persalinan ERACS",
    description:
      "Metode persalinan caesar ERACS untuk pemulihan yang jauh lebih cepat.",
    image: "/images/promo/paket5.jpeg",
  },
  {
    id: 6,
    title: "Operasi Mata Katarak",
    description:
      "Kembalikan kejernihan penglihatan Anda dengan prosedur operasi katarak teknologi Phacoemulsification.",
    image: "/images/promo/paket6.jpeg",
  },
  {
    id: 7,
    title: "Medical Checkup Jamaah Haji",
    description:
      "Pemeriksaan kesehatan menyeluruh bagi calon jamaah haji untuk memastikan kondisi fisik prima.",
    image: "/images/promo/paket7.jpeg",
  },
  {
    id: 8,
    title: "Tes Bebas Narkoba",
    description:
      "Layanan uji saring narkoba yang cepat, akurat, dan rahasia untuk keperluan edukasi, kerja, maupun instansi.",
    image: "/images/promo/paket8.jpeg",
  },
  {
    id: 9,
    title: "Medical Checkup ART & Driver",
    description:
      "Pemeriksaan kesehatan menyeluruh bagi asisten rumah tangga dan pengemudi demi kenyamanan dan keamanan keluarga Anda.",
    image: "/images/promo/paket9.jpeg",
  },
  {
    id: 10,
    title: "Pap Smear",
    description:
      "Deteksi dini kanker serviks (leher rahim) melalui pemeriksaan sitologi yang aman dan ditangani oleh tim medis ahli.",
    image: "/images/promo/paket10.jpeg",
  },
  {
    id: 11,
    title: "Antenatal Care",
    description:
      "Pemeriksaan kehamilan berkala untuk memantau kesehatan ibu dan tumbuh kembang janin secara optimal.",
    image: "/images/promo/paket11.jpeg",
  },
  {
    id: 12,
    title: "Imun Booster",
    description:
      "Tingkatkan daya tahan dan kebugaran tubuh secara instan dengan injeksi vitamin dan nutrisi esensial.",
    image: "/images/promo/paket12.jpeg",
  },
];

const STATS_DATA = [
  {
    icon: "/images/icons/doctor.svg",
    value: 47,
    suffix: "",
    text: "Tenaga Medis Profesional",
  },
  {
    icon: "/images/icons/poly.svg",
    value: 8500,
    suffix: "+",
    text: "Pasien Poliklinik pernah ditangani",
  },
  {
    icon: "/images/icons/patient.svg",
    value: 2500,
    suffix: "+",
    text: "Pasien Rawat Inap pernah ditangani",
  },
  {
    icon: "/images/icons/bed.svg",
    value: 100,
    suffix: "+",
    text: "Kamar Perawatan Modern",
  },
];

type Promo = (typeof PROMO_DATA)[number];
type Stat = (typeof STATS_DATA)[number];

const VISIBLE_PROMO_COUNT = 8;
const LOADING_DELAY_MS = 700;

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;
const REVEAL_VIEWPORT = { once: true, margin: "-80px" } as const;

const promoCardVariants: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      delay: (index % 4) * 0.1,
      ease: REVEAL_EASE,
    },
  }),
};

const formatNumber = (value: number) =>
  value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const getDotCount = (slider: {
  track: { details: { maxIdx: number } | null };
}) => (slider.track.details?.maxIdx ?? 0) + 1;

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

interface CountUpProps {
  value: number;
  suffix?: string;
  duration?: number;
}

function CountUp({ value, suffix = "", duration = 2.2 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || reduceMotion) return;

    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => setCount(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, reduceMotion, value, duration]);

  const currentText = `${formatNumber(reduceMotion ? value : count)}${suffix}`;
  const finalText = `${formatNumber(value)}${suffix}`;

  return (
    <span ref={ref} className="relative inline-block tabular-nums">
      <span className="invisible" aria-hidden="true">
        {finalText}
      </span>
      <span className="absolute inset-0 text-center" aria-hidden="true">
        {currentText}
      </span>
      <span className="sr-only">{finalText}</span>
    </span>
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
      aria-label="Slide promo"
      className="flex min-h-8 items-center justify-center gap-4"
    >
      {Array.from({ length: count }, (_, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(index)}
            className="relative flex h-8 w-8 cursor-pointer items-center justify-center focus:outline-none"
            aria-label={`Slide promo ${index + 1}`}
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

function StatItem({ stat, index }: { stat: Stat; index: number }) {
  return (
    <motion.li
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
    >
      <div className="relative mb-3 h-12 w-12 sm:h-14 sm:w-14 md:mb-4 md:h-12 md:w-12 lg:h-16 lg:w-16 xl:h-20 xl:w-20">
        <Image
          src={stat.icon}
          alt=""
          fill
          sizes="(min-width: 1280px) 80px, (min-width: 1024px) 64px, 56px"
          className="object-contain brightness-0 invert"
        />
      </div>

      <div className="flex flex-col items-center justify-center gap-y-2 text-center md:gap-y-3">
        <p className="shrink-0 text-2xl font-bold leading-none text-white sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl">
          <CountUp value={stat.value} suffix={stat.suffix} />
        </p>
        <p className="max-w-[220px] text-sm font-bold uppercase leading-tight text-white/90 md:max-w-[150px] md:text-xs lg:max-w-[210px] lg:text-sm xl:max-w-[250px] xl:text-base">
          {stat.text}
        </p>
      </div>
    </motion.li>
  );
}

function PromoCard({ promo }: { promo: Promo }) {
  const href = `/promo/${promo.id}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-gray-300 bg-white">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-square w-full overflow-hidden bg-gray-50"
      >
        <Image
          src={promo.image}
          alt=""
          width={500}
          height={500}
          className="h-full w-full object-cover"
          priority={promo.id <= 4}
        />
      </Link>

      <div className="flex grow flex-col bg-white p-4 text-center md:p-10">
        <h3 className="mb-2 flex min-h-12 items-center justify-center text-xl font-bold leading-normal text-[#003f88]">
          <Link
            href={href}
            className="transition-colors duration-300 hover:text-[#e67e22]"
          >
            {promo.title}
          </Link>
        </h3>
        <p className="mb-5 mt-10 line-clamp-3 text-[10px] leading-normal text-gray-500 md:line-clamp-4 md:text-xs">
          {promo.description}
        </p>
        <Link
          href={href}
          aria-label={`Selengkapnya tentang ${promo.title}`}
          className="mt-auto block w-full bg-[#003f88] py-2 text-[10px] font-semibold text-white transition-colors duration-700 group-hover:bg-[#e67e22] md:text-xs"
        >
          → Selengkapnya
        </Link>
      </div>
    </article>
  );
}

function PromoSection() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSliderReady, setIsSliderReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dotCount, setDotCount] = useState(0);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, {
    once: true,
    margin: "0px 0px -80px 0px",
  });
  const reduceMotion = useReducedMotion();

  const [sliderRef, sliderInstance] = useKeenSlider<HTMLUListElement>({
    initial: 0,
    slides: { perView: 2, spacing: 0 },
    breakpoints: {
      "(min-width: 1024px)": {
        slides: { perView: 4, spacing: 0 },
      },
    },
    slideChanged(slider) {
      setActiveIndex(slider.track.details.rel);
    },
    created(slider) {
      setDotCount(getDotCount(slider));
      setIsSliderReady(true);
    },
    updated(slider) {
      setDotCount(getDotCount(slider));
      setActiveIndex(slider.track.details.rel);
    },
  });

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), LOADING_DELAY_MS);
    return () => clearTimeout(timeout);
  }, []);

  const showSkeleton = isLoading || !isSliderReady;
  const showCards = !!reduceMotion || (isSliderReady && isInView);

  return (
    <section
      aria-labelledby="promo-heading"
      className="relative z-10 w-full px-4 pb-20 sm:px-6 lg:px-8 xl:px-[18vw]"
    >
      <div className="absolute inset-x-0 bottom-0 top-1/3 z-0 bg-white" />

      <div className="relative z-10 mx-auto max-w-[1116px] xl:max-w-none">
        <Reveal className="mb-8">
          <h2
            id="promo-heading"
            className="text-center text-3xl font-bold text-white md:text-4xl"
          >
            Penawaran promo spesial paket kesehatan
          </h2>
        </Reveal>

        <div ref={wrapperRef} className="relative -mx-2 md:-mx-3">
          {showSkeleton && <PromoCardSkeleton count={4} />}

          {!isLoading && (
            <ul
              ref={sliderRef}
              className={`keen-slider w-full ${
                isSliderReady
                  ? ""
                  : "pointer-events-none absolute inset-x-0 top-0 opacity-0"
              }`}
            >
              {PROMO_DATA.slice(0, VISIBLE_PROMO_COUNT).map((promo, index) => (
                <li key={promo.id} className="keen-slider__slide p-2 md:p-3">
                  <motion.div
                    className="h-full"
                    variants={promoCardVariants}
                    custom={index}
                    initial={reduceMotion ? false : "hidden"}
                    animate={showCards ? "visible" : "hidden"}
                  >
                    <PromoCard promo={promo} />
                  </motion.div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <SliderDots
            count={isSliderReady ? dotCount : 0}
            activeIndex={activeIndex}
            onSelect={(index) => sliderInstance.current?.moveToIdx(index)}
          />
        </Reveal>

        <Reveal delay={0.15} className="mt-12 text-center">
          <Link
            href="/promo"
            className="inline-block text-sm font-semibold text-[#3D8ECB] transition-all duration-700 hover:text-[#e67e22] hover:underline md:text-base"
          >
            Lihat Semua Promo <span className="text-base">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function WelcomeSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="welcome-heading"
      className="relative z-10 w-full px-4 pb-16 pt-20 text-white sm:px-6 lg:px-8 xl:px-[18vw]"
    >
      <div className="mx-auto max-w-[1116px] xl:max-w-none">
        <header className="mb-16 text-center">
          <Reveal y={20}>
            <Image
              src="/medikalestari.png"
              alt="Logo Medika Lestari"
              width={320}
              height={80}
              className="mx-auto mb-6 h-20 w-auto object-contain"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <h2
              id="welcome-heading"
              className="mb-4 text-2xl font-bold md:text-[45px]"
            >
              Selamat Datang di Rumah Sakit Medika Lestari
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mx-auto mb-4 max-w-4xl text-sm leading-normal text-white/90 md:text-base">
              Kami hadir sebagai rumah sakit umum modern di Kota Tangerang yang
              berkomitmen memberikan pelayanan kesehatan terpadu, profesional,
              dan penuh kepedulian demi kenyamanan Anda dan keluarga.
            </p>
          </Reveal>
        </header>

        <ul className="grid grid-cols-2 items-start gap-x-4 gap-y-10 text-center sm:gap-x-6 md:grid-cols-4 md:gap-y-12 lg:gap-x-8">
          {STATS_DATA.map((stat, index) => (
            <StatItem key={stat.text} stat={stat} index={index} />
          ))}
        </ul>

        <motion.hr
          className="mt-16 border-white/50"
          initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.9, ease: REVEAL_EASE }}
        />
      </div>
    </section>
  );
}

export default function PromoKesehatan() {
  return (
    <div className="relative w-full overflow-hidden bg-white antialiased">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-48 top-0 z-0"
      >
        <Image
          src="/informasi.jpg"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none select-none object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#003f88]/95" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-0 h-48 bg-white" />

      <WelcomeSection />
      <PromoSection />
    </div>
  );
}
