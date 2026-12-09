"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  motion,
  useMotionValue,
  animate,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";

interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  href: string;
}

const REVIEWS: Review[] = [
  {
    id: 1,
    author: "Diah Delina",
    rating: 5,
    text: "Pengalaman melahirkan di RS Medika Lestari sangat memuaskan. Dari pendaftaran yang cepat, pelayanan yang ramah, hingga proses pemeriksaan yang tidak perlu menunggu lama. Saya USG dan melahirkan caesar ERACS dengan Dr. Kendrick Liong — dokter yang sangat baik, ramah, dan detail dalam menjelaskan. Perawat dan bidan sigap serta membantu. Kamar SVIP Lely juga bersih, rapi, dan nyaman. Terima kasih Mas Angga dan seluruh tim RS Medika Lestari. Sangat rekomendasi 🙏",
    href: "https://maps.app.goo.gl/z68tfUZiL5jLkBig8",
  },
  {
    id: 2,
    author: "Veren Salsa",
    rating: 5,
    text: "bessttt deh pelayanan walaupun lama maklumin aja yang penting staff2 nya ramah ramah kalo gue nanya jadi gak sungkan karna staff nya emng baik2 jawaban nya gak ngegas atau gak ngotot2,gk kaya tempat lain sok sok an jutek pengen gua tampol aja rasanya,untuk dokter THT dr.nadhila dan sus nya terimkasih sudah sabar dan penjelasan nya gak ngotot dan menghadapi aku meler parah ini dengan sabar dan ngang ngong ngang ngong🤧😂.",
    href: "https://maps.app.goo.gl/Xwg3pewgjAXwiPgcA",
  },
  {
    id: 3,
    author: "Friska Junita",
    rating: 5,
    text: "Alhamdullilah beruntung bisa lahiran di RS Medika Lestari. USG dan melahirkan caesar eracs dengan Dr. Kendrick Liong. Masyallah dokternya baik hati, ramah dan detail menjelaskan setiap pertanyaan. Perawat staf bidannya sigap, ramah dan sangat membantu. Pelayanan disini sangat sangat memuaskan, Dan kamar Rawat inap bersih, nyaman. Dapet fasilitas SVIP jugaa masyaallah berasa nginep di hotel hihi. Terimakasih RS Medika Lestari. Sehat selalu Dr. Kendrick liong.",
    href: "https://maps.app.goo.gl/ccmz5QQv8M64ziXNA",
  },
  {
    id: 4,
    author: "ADI ANTO",
    rating: 5,
    text: "Jam 1 malem harus ke ugd karena anak sakit. Sampai pintu pendaftaran di sambut dengan senyuman ramah petugas pendaftaran dan harus di ranap. Thanks ya RS medika lestari good experience 🙏 cuma parkir nya musti ada petugas khusus dari RS. Thank you.",
    href: "https://maps.app.goo.gl/prEZmJqBC1D13Kwi7",
  },
  {
    id: 5,
    author: "anas tasya",
    rating: 5,
    text: "semenjak masuk kelas ibu jadi lebih semangat buat kontrol kehamilan. Setiap bulan selalu cek usg dimedika lestari pejelasan dokter Kendrick sangat detail dan mengedukasi Semoga bisa lancar sampai persalinan di medika lestari 😇 terimakasih jg buat tim medika mas angga&mas karis dan bidan² yg selalu memberi afirmasi positif dikelas ibu 🙏",
    href: "https://maps.app.goo.gl/gHLU5YZn9triKhyP9",
  },
  {
    id: 6,
    author: "Dhea Aryanti",
    rating: 5,
    text: "Melahirkan di RS Medika Lestari merupakan pilihan yang sangat tepat. Selama saya hamil & melahirkan di RS medika lestari memberikan pengalaman yang sangat luar biasa baik, mulai dari Dokternya, staff para perawat and bidan yang membantu proses melahirkan sangat tidak mengecewakan. Pelayanan ny sangat memuaskan. Jangan ragu untuk berobat ataupun melahirkan di RS Medika Lestari.",
    href: "https://maps.app.goo.gl/26njXCsTPG9fnt8F6",
  },
];

const MORE_REVIEWS_URL =
  "https://www.google.com/maps/place/RS+Medika+Lestari/@-6.2248952,106.708865,866m/data=!3m2!1e3!5s0x2e69fb20f9710f11:0xb1df070900c513d2!4m16!1m9!3m8!1s0x2e69fa1cb5b440a1:0xe21244587f98ac8f!2sRS+Medika+Lestari!8m2!3d-6.2248952!4d106.7114399!9m1!1b1!16s%2Fg%2F11h0hgmvp!3m5!1s0x2e69fa1cb5b440a1:0xe21244587f98ac8f!8m2!3d-6.2248952!4d106.7114399!16s%2Fg%2F11h0hgmvp?hl=id-ID&entry=ttu&g_ep=EgoyMDI2MDUyNi4wIKXMDSoASAFQAw%3D%3D";

const MAX_RATING = 5;
const CARD_STAGGER = 0.08;
const STAR_DELAY = 0.5;
const STAR_STAGGER = 0.25;
const STAR_COLORS = { empty: "#E2E8F0", filled: "#F59E0B" };
const DRAG_CLICK_BLOCK_MS = 100;

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;
const REVEAL_VIEWPORT = { once: true, margin: "-80px" } as const;
const SNAP_SPRING = { type: "spring", stiffness: 250, damping: 25 } as const;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      delay: index * CARD_STAGGER,
      ease: REVEAL_EASE,
    },
  }),
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}

function Reveal({ children, delay = 0, y = 28 }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.7, delay, ease: REVEAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface StarRatingProps {
  rating: number;
  baseDelay: number;
  isVisible: boolean;
}

function StarRating({ rating, baseDelay, isVisible }: StarRatingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <span
      className="flex items-center gap-1"
      role="img"
      aria-label={`Rating ${rating} dari ${MAX_RATING}`}
    >
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <motion.svg
          key={index}
          viewBox="0 0 24 24"
          className="h-5 w-5 md:h-6 md:w-6"
          aria-hidden="true"
          initial={reduceMotion ? false : { fill: STAR_COLORS.empty }}
          animate={{
            fill:
              isVisible && index < rating
                ? STAR_COLORS.filled
                : STAR_COLORS.empty,
          }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            delay: baseDelay + index * STAR_STAGGER,
          }}
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </motion.svg>
      ))}
    </span>
  );
}

function Avatar() {
  return (
    <span
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#003f88] md:h-16 md:w-16"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white md:h-8 md:w-8">
        <circle cx="12" cy="8" r="4.2" />
        <path d="M4 20.5c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5z" />
      </svg>
    </span>
  );
}

interface ReviewCardProps {
  review: Review;
  index: number;
  isVisible: boolean;
  onClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  onFocus: (event: React.FocusEvent<HTMLAnchorElement>) => void;
}

function ReviewCard({
  review,
  index,
  isVisible,
  onClick,
  onFocus,
}: ReviewCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.li
      className="w-[320px] shrink-0 md:w-[420px]"
      variants={cardVariants}
      custom={index}
      initial={reduceMotion ? false : "hidden"}
      animate={isVisible ? "visible" : "hidden"}
    >
      <a
        href={review.href}
        target="_blank"
        rel="noopener noreferrer"
        draggable={false}
        onClick={onClick}
        onFocus={onFocus}
        className="block h-[310px] cursor-pointer select-none bg-white p-6 text-left shadow-md transition-shadow duration-300 hover:shadow-lg md:h-[340px] md:p-7"
      >
        <figure className="flex h-full flex-col justify-between">
          <blockquote>
            <p className="line-clamp-7 break-words text-sm font-normal leading-relaxed text-slate-700 md:text-base">
              &quot;{review.text}&quot;
            </p>
          </blockquote>

          <figcaption className="flex items-center justify-between gap-4">
            <Avatar />
            <span className="flex min-w-0 flex-col items-end gap-2">
              <cite
                className="max-w-full truncate text-right text-base font-bold not-italic leading-tight text-slate-800 md:text-lg"
                title={review.author}
              >
                {review.author}
              </cite>
              <StarRating
                rating={review.rating}
                baseDelay={index * CARD_STAGGER + STAR_DELAY}
                isVisible={isVisible}
              />
            </span>
          </figcaption>
        </figure>
      </a>
    </motion.li>
  );
}

interface SliderDotsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}

function SliderDots({ count, activeIndex, onSelect }: SliderDotsProps) {
  return (
    <nav aria-label="Navigasi ulasan" className="flex items-center gap-4">
      {Array.from({ length: count }, (_, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(index)}
            className="relative flex h-8 w-8 cursor-pointer items-center justify-center focus:outline-none"
            aria-label={`Halaman ulasan ${index + 1}`}
            aria-current={isActive ? "true" : undefined}
          >
            <motion.span
              animate={{ backgroundColor: isActive ? "#3D8ECB" : "#ffffff" }}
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
              className="pointer-events-none absolute z-0 h-9 w-9 origin-center rounded-full border-[5px] border-white bg-white"
            />
          </button>
        );
      })}
    </nav>
  );
}

function useSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const isDragging = useRef(false);
  const x = useMotionValue(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [metrics, setMetrics] = useState({ minX: 0, step: 0 });

  const pageCount = metrics.step
    ? Math.ceil(-metrics.minX / metrics.step) + 1
    : 1;

  const getPosition = (index: number) =>
    Math.max(-index * metrics.step, metrics.minX);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const observer = new ResizeObserver(() => {
      const [first, second] = Array.from(track.children) as HTMLElement[];

      setMetrics({
        minX: Math.min(0, container.offsetWidth - track.scrollWidth),
        step: second ? second.offsetLeft - first.offsetLeft : 0,
      });
    });

    observer.observe(container);
    observer.observe(track);

    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const page = Math.min(Math.max(index, 0), pageCount - 1);
    setActiveIndex(page);
    animate(x, getPosition(page), SNAP_SPRING);
  };

  const handleDragStart = () => {
    isDragging.current = true;
  };

  const handleDragEnd = () => {
    setTimeout(() => {
      isDragging.current = false;
    }, DRAG_CLICK_BLOCK_MS);

    const distances = Array.from({ length: pageCount }, (_, index) =>
      Math.abs(x.get() - getPosition(index)),
    );
    goTo(distances.indexOf(Math.min(...distances)));
  };

  const preventClickAfterDrag = (event: React.MouseEvent) => {
    if (isDragging.current) event.preventDefault();
  };

  return {
    containerRef,
    trackRef,
    x,
    minX: metrics.minX,
    pageCount,
    activeIndex: Math.min(activeIndex, pageCount - 1),
    goTo,
    handleDragStart,
    handleDragEnd,
    preventClickAfterDrag,
  };
}

export default function ServiceSection() {
  const {
    containerRef,
    trackRef,
    x,
    minX,
    pageCount,
    activeIndex,
    goTo,
    handleDragStart,
    handleDragEnd,
    preventClickAfterDrag,
  } = useSlider();

  const isInView = useInView(containerRef, {
    once: true,
    margin: "0px 0px -100px 0px",
  });
  const reduceMotion = useReducedMotion();
  const showCards = isInView || !!reduceMotion;

  return (
    <section
      aria-labelledby="review-heading"
      className="w-full overflow-clip bg-[#3D8ECB] py-16 font-sans md:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-4 md:px-8 xl:max-w-none xl:px-[18vw]">
        <header className="mb-12 text-center">
          <Reveal>
            <h2
              id="review-heading"
              className="mb-3 text-3xl font-bold tracking-wide text-white md:text-4xl"
            >
              Ulasan Pasien
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-sm leading-relaxed text-white md:text-base">
              Apa kata mereka yang telah merasakan langsung pelayanan dan
              fasilitas medis di Rumah Sakit Medika Lestari?
            </p>
          </Reveal>
        </header>

        <div ref={containerRef} className="w-full">
          <motion.ul
            ref={trackRef}
            className="flex w-max cursor-grab gap-6 pb-6 active:cursor-grabbing"
            style={{ x }}
            drag="x"
            dragConstraints={{ left: minX, right: 0 }}
            dragElastic={0.08}
            dragMomentum={false}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            {REVIEWS.map((review, index) => (
              <ReviewCard
                key={review.id}
                review={review}
                index={index}
                isVisible={showCards}
                onClick={preventClickAfterDrag}
                onFocus={(event) => {
                  if (event.target.matches(":focus-visible")) goTo(index);
                }}
              />
            ))}
          </motion.ul>
        </div>

        <footer className="mt-10">
          <Reveal delay={0.1} y={20}>
            <div className="flex items-center justify-between md:justify-start md:gap-8">
              <SliderDots
                count={pageCount}
                activeIndex={activeIndex}
                onSelect={goTo}
              />

              <a
                href={MORE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm font-semibold text-white transition-all duration-700 hover:text-[#e67e22] hover:underline"
              >
                <span aria-hidden="true" className="text-base">
                  →
                </span>
                <span className="md:hidden">Lainnya</span>
                <span className="hidden md:inline">Lihat ulasan lainnya</span>
              </a>
            </div>
          </Reveal>
        </footer>
      </div>
    </section>
  );
}
