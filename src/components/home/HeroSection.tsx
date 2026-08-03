import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Download, Play } from 'lucide-react';
import { SCHOOL } from '@/data/school';

const SLIDES = [
  {
    id: 1,
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_71d4b93e-0ee9-4bd4-8a60-3da9aa721c52.jpg',
    alt: 'Students at Al-Khulafau Arashiduun Islamic Senior High School',
  },
  {
    id: 2,
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_6c4861a4-598b-495a-b7a3-20c177a0f1d3.jpg',
    alt: 'School assembly and outdoor ceremonies',
  },
  {
    id: 3,
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_ba8e1042-343e-445d-a3f0-a501c9b4778d.jpg',
    alt: 'School campus and facilities',
  },
];

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (idx: number) => setCurrentSlide(idx);
  const prev = () => setCurrentSlide(prev => (prev - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrentSlide(prev => (prev + 1) % SLIDES.length);

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-foreground">
      {/* Slides */}
      {SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentSlide ? 'opacity-100' : 'opacity-0'}`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="max-w-2xl">
          {/* School identity */}
          <div className="flex items-center gap-4 mb-6 opacity-0 intersect:opacity-100 transition duration-700">
            <img
              src={SCHOOL.crestUrl}
              alt="School Crest"
              className="h-16 md:h-20 w-auto object-contain drop-shadow-lg"
            />
            <div>
              <div className="text-white/80 text-xs md:text-sm font-medium uppercase tracking-widest">
                Al-Khulafau Arashiduun
              </div>
              <div className="text-white/60 text-xs uppercase tracking-wider">
                Islamic Senior High School
              </div>
            </div>
          </div>

          {/* Tag */}
          <div className="inline-flex items-center gap-2 mb-4 opacity-0 intersect:opacity-100 transition duration-700 delay-100">
            <div className="h-px w-8 bg-school-green" />
            <span className="text-xs text-white/70 uppercase tracking-widest font-medium">
              Faith · Knowledge · Discipline · Service
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-5 opacity-0 intersect:opacity-100 transition duration-700 delay-200">
            Building Responsible<br />
            <span className="text-school-green">Leaders</span> Guided by<br />
            the Qur'an and Sunnah
          </h1>

          <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8 max-w-xl opacity-0 intersect:opacity-100 transition duration-700 delay-300">
            A centre of academic excellence and Islamic education committed to developing disciplined, knowledgeable and God-conscious leaders for a better tomorrow.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 opacity-0 intersect:opacity-100 transition duration-700 delay-[400ms]">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 bg-school-green text-white px-6 py-3 rounded font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Apply Now
            </Link>
            <button
              className="inline-flex items-center gap-2 border border-white/60 text-white px-6 py-3 rounded font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              <Play size={14} />
              Virtual Tour
            </button>
            <button
              className="inline-flex items-center gap-2 border border-white/40 text-white/80 px-6 py-3 rounded font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              <Download size={14} />
              Download Prospectus
            </button>
          </div>
        </div>
      </div>

      {/* Slide controls */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            className={`rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'w-6 h-2 bg-school-green' : 'w-2 h-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
