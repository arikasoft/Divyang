"use client";

import Image from "next/image";
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  FileSearch,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

type Slide = {
  id: number;
  image: string;
  badgeHi: string;
  badgeEn: string;
  titleHi: string;
  titleEn: string;
  textHi: string;
  textEn: string;
  buttonHi: string;
  buttonEn: string;
  href: string;
};

export default function HomeSlider() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const slides: Slide[] = [
    {
      id: 1,
      image: "/slider/divyang-assistance.jpg",
      badgeHi: "दिव्यांग सहायता",
      badgeEn: "DIVYANG ASSISTANCE",
      titleHi: "आपकी जरूरत, हमारी सहायता",
      titleEn: "Your Need, Our Support",
      textHi:
        "दिव्यांग नागरिकों के लिए सहायता प्राप्त करना अब आसान है। घर बैठे ऑनलाइन आवेदन करें।",
      textEn:
        "Getting assistance is now easier. Apply online from wherever you are.",
      buttonHi: "अभी आवेदन करें",
      buttonEn: "Apply Now",
      href: "/apply",
    },

    {
      id: 2,
      image: "/slider/divyang-education.jpg",
      badgeHi: "शिक्षा और अवसर",
      badgeEn: "EDUCATION & OPPORTUNITY",
      titleHi: "हर सपने को अवसर मिले",
      titleEn: "Every Dream Deserves an Opportunity",
      textHi:
        "शिक्षा, कौशल और बेहतर अवसरों की दिशा में आगे बढ़ने के लिए सहायता प्राप्त करें।",
      textEn:
        "Access support that helps you move forward with education, skills and opportunities.",
      buttonHi: "सहायता देखें",
      buttonEn: "Explore Support",
      href: "/apply",
    },

    {
      id: 3,
      image: "/slider/divyang-health.jpg",
      badgeHi: "स्वास्थ्य सहायता",
      badgeEn: "HEALTH SUPPORT",
      titleHi: "स्वस्थ जीवन की ओर एक कदम",
      titleEn: "A Step Towards Better Living",
      textHi:
        "जरूरत के अनुसार स्वास्थ्य सहायता के लिए अपना आवेदन दर्ज करें।",
      textEn:
        "Submit your request for health-related assistance based on your needs.",
      buttonHi: "स्वास्थ्य सहायता",
      buttonEn: "Health Assistance",
      href: "/apply",
    },

    {
      id: 4,
      image: "/slider/divyang-employment.jpg",
      badgeHi: "रोजगार और आत्मनिर्भरता",
      badgeEn: "EMPLOYMENT & INDEPENDENCE",
      titleHi: "आत्मनिर्भर बनने की ओर",
      titleEn: "Towards Independence",
      textHi:
        "कौशल और अवसरों के माध्यम से आत्मनिर्भरता की दिशा में आगे बढ़ें।",
      textEn:
        "Move towards independence through skills, opportunities and support.",
      buttonHi: "शुरू करें",
      buttonEn: "Get Started",
      href: "/register",
    },
  ];

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const slide = slides[active];

  function previousSlide() {
    setActive(
      (current) =>
        (current - 1 + slides.length) % slides.length
    );
  }

  function nextSlide() {
    setActive(
      (current) =>
        (current + 1) % slides.length
    );
  }

  return (
    <section
      className="bg-[#F6F8FC] py-5 sm:py-7"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1500px] px-3 sm:px-6 lg:px-8">

        <div className="relative h-[390px] overflow-hidden rounded-[26px] shadow-2xl sm:h-[460px] lg:h-[520px]">

          {/* IMAGE */}

          <Image
            key={slide.image}
            src={slide.image}
            alt={
              isHindi
                ? slide.titleHi
                : slide.titleEn
            }
            fill
            priority={active === 0}
            sizes="100vw"
            className="object-cover transition-transform duration-700"
          />

          {/* DARK OVERLAY */}

          <div className="absolute inset-0 bg-gradient-to-r from-[#080D22]/90 via-[#111936]/65 to-[#111936]/10" />

          {/* CONTENT */}

          <div className="relative z-10 flex h-full items-center px-6 sm:px-10 lg:px-16">

            <div className="max-w-2xl text-white">

              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.18em] backdrop-blur">

                <Accessibility size={14} />

                {isHindi
                  ? slide.badgeHi
                  : slide.badgeEn}

              </div>

              <h2 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">

                {isHindi
                  ? slide.titleHi
                  : slide.titleEn}

              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">

                {isHindi
                  ? slide.textHi
                  : slide.textEn}

              </p>

              <a
                href={slide.href}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-xs font-black text-[#17213E] shadow-lg transition hover:bg-[#F0C96B]"
              >
                {isHindi
                  ? slide.buttonHi
                  : slide.buttonEn}

                <ArrowRight size={16} />
              </a>

            </div>

          </div>

          {/* TOP RIGHT BADGE */}

          <div className="absolute right-5 top-5 z-20 hidden items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3 py-2 text-[9px] font-bold text-white/80 backdrop-blur sm:flex">

            <ShieldCheck size={13} />

            {isHindi
              ? "सुरक्षित डिजिटल सेवा"
              : "Secure Digital Service"}

          </div>

          {/* PREVIOUS */}

          <button
            type="button"
            onClick={previousSlide}
            aria-label={
              isHindi
                ? "पिछली स्लाइड"
                : "Previous slide"
            }
            className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur transition hover:bg-white hover:text-[#17213E]"
          >
            <ArrowLeft size={17} />
          </button>

          {/* NEXT */}

          <button
            type="button"
            onClick={nextSlide}
            aria-label={
              isHindi
                ? "अगली स्लाइड"
                : "Next slide"
            }
            className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur transition hover:bg-white hover:text-[#17213E]"
          >
            <ArrowRight size={17} />
          </button>

          {/* BOTTOM CONTROLS */}

          <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between sm:left-10 sm:right-10">

            {/* DOTS */}

            <div className="flex items-center gap-2">

              {slides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Slide ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    active === index
                      ? "w-9 bg-white"
                      : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}

            </div>

            {/* COUNTER */}

            <div className="rounded-full border border-white/15 bg-black/20 px-3 py-1.5 text-[9px] font-black text-white/70 backdrop-blur">

              {String(active + 1).padStart(2, "0")}
              {" / "}
              {String(slides.length).padStart(2, "0")}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}