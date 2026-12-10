import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "wouter";
import { useGetSliders, useGetCourses } from "@/lib/api-client";
import { getUser } from "@/lib/auth";
import CoursePrice from "@/components/CoursePrice";
import { BATCH_THUMBNAIL_URL } from "@/lib/course-media";

function SliderCarousel() {
  const { data: sliders, isLoading } = useGetSliders();
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const items = Array.isArray(sliders) ? sliders : [];

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % Math.max(items.length, 1));
  }, [items.length]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + Math.max(items.length, 1)) % Math.max(items.length, 1));
  }, [items.length]);

  useEffect(() => {
    if (items.length <= 1) return;
    timerRef.current = setInterval(next, 4000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [items.length, next]);

  if (isLoading) return <div className="w-full h-52 md:h-80 skeleton rounded-none" />;
  if (!items.length) return null;

  return (
    <div className="relative mx-auto mt-2 w-full max-w-6xl overflow-hidden border-y border-[hsl(var(--border))] bg-black" style={{ aspectRatio: "16/6" }}>
      {items.map((slide, i) => (
        <div
          key={slide.rowId}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          <img
            src={slide.imageUrl}
            alt={slide.name}
            className="w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6 text-white">
            <p className="text-sm md:text-base font-semibold drop-shadow">{slide.name}</p>
          </div>
        </div>
      ))}
      {items.length > 1 && (
        <>
          <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-colors">
            <ChevronLeft size={18} />
          </button>
          <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-colors">
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-3 right-4 flex gap-1.5">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-white w-5" : "bg-white/50"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
const exams = ["NORCET", "AIIMS Nursing", "ESIC Nursing", "CHO (Community Health)", "DSSSB", "RUHS", "State Nursing Exams"];

  const courseList = Array.isArray(courses) ? courses : [];

  return (
    <Layout>
      <SliderCarousel />

      {/* Editorial hero */}
      <section className="tnc-hero-gradient overflow-hidden px-4 py-14 text-white md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[hsl(var(--secondary))]">
              <Sparkles size={14} /> The focused study desk
            </div>
            <h1 className="display-serif max-w-3xl text-5xl leading-[0.98] md:text-7xl">
              Make your next<br />
              <span className="text-[hsl(var(--secondary))]">attempt count.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              A calmer, sharper way to prepare for NORCET, AIIMS, CHO and the exams that move your nursing career forward.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/courses"
                className="flex items-center justify-center gap-2 bg-[hsl(var(--secondary))] px-7 py-3.5 text-sm font-bold text-[hsl(var(--foreground))] shadow-[5px_5px_0_hsl(10_78%_61%)] transition-transform hover:-translate-y-1"
                data-testid="hero-btn-courses"
              >
                Start with courses <ArrowRight size={16} />
              </Link>
              <Link
                href="/register"
                className="flex items-center justify-center gap-2 border border-white/30 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-colors"
                data-testid="hero-btn-register"
              >
                Meet the community <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.18 }} className="relative mx-auto w-full max-w-md">
            <div className="absolute -right-3 -top-3 h-full w-full border border-[hsl(var(--secondary))]" />
            <div className="winter-frosted-panel relative p-3 text-[hsl(var(--foreground))] editorial-shadow">
              <div className="winter-hero-image relative h-64 overflow-hidden bg-[hsl(var(--muted))] md:h-80">
                <img src="https://i.pinimg.com/736x/14/cd/37/14cd3762b025549304c79af5e96d6b15.jpg" alt="Nursing study material" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[hsl(var(--secondary))]"><Stethoscope size={14} /> Exam room ready</div>
                  <p className="display-serif text-2xl">Study less scattered. Remember more.</p>
                </div>
              </div>
              <div className="flex items-center justify-between px-1 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[hsl(var(--muted-foreground))]">
                <span>Video / notes / tests</span><span>01 — 03</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-[hsl(var(--border))] bg-[hsl(var(--card))] py-7">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-0 divide-x divide-[hsl(var(--border))] px-4 md:grid-cols-4">
          {[
            { value: "1,50,000+", label: "Students Enrolled" },
            { value: `${courseList.length || "90"}+`, label: "Courses" },
            { value: "59,000+", label: "Video Lectures" },
            { value: "6,700+", label: "Mock Tests" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-black text-[hsl(var(--primary))] md:text-3xl">{stat.value}</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[hsl(var(--muted-foreground))]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-16" style={{ backgroundColor: "hsl(var(--background))" }}>
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[hsl(var(--border))] pb-5 sm:flex-row sm:items-end">
            <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[hsl(var(--accent))]">Your toolkit</p><h2 className="display-serif text-4xl text-[hsl(var(--foreground))]">Built for the long haul.</h2></div>
            <p className="max-w-xs text-sm text-[hsl(var(--muted-foreground))]">Everything you need to keep your preparation moving, even on ordinary days.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                whileHover={{ y: -4 }}
                className="border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 text-left transition-transform hover:-translate-y-1"
              >
                <div className="mb-8 flex h-11 w-11 items-center justify-center bg-[hsl(var(--primary))]">
                  <Icon size={21} className="text-[hsl(var(--secondary))]" />
                </div>
                <h3 className="mb-1 text-sm font-bold text-[hsl(var(--foreground))]">{title}</h3>
                <p className="text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview — newest first, skip loading flicker */}
      <section className="bg-[hsl(var(--card))] px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7 flex items-end justify-between border-b border-[hsl(var(--border))] pb-5">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[hsl(var(--accent))]">The library</p>
              <h2 className="display-serif text-4xl text-[hsl(var(--foreground))]">Choose your next win.</h2>
            </div>
            <Link
              href="/courses"
              className="hidden items-center gap-1 text-sm font-semibold text-[hsl(var(--primary))] hover:underline sm:flex"
              data-testid="link-all-courses"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>

          {coursesLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                  <div key={i} className="overflow-hidden border border-[hsl(var(--border))] bg-[hsl(var(--card))]">
                  <div className="h-40 skeleton" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 skeleton rounded w-3/4" />
                    <div className="h-3 skeleton rounded w-full" />
                    <div className="h-8 skeleton rounded mt-3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {courseList.slice(0, 6).map((course) => (
                <CourseCard key={course.rowId} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Exam coverage */}
      <section className="tnc-hero-gradient px-4 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 max-w-xl"><p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[hsl(var(--secondary))]">Know the route</p><h2 className="display-serif text-4xl">One desk. Many destinations.</h2><p className="mt-3 text-sm leading-relaxed text-white/65">Build a focused plan for the exam that matters to you, then keep showing up.</p></div>
          <div className="flex flex-wrap gap-3">
            {exams.map((exam) => (
              <div
                key={exam}
                className="border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold backdrop-blur-sm transition-colors hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))]"
              >
                {exam}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[hsl(var(--background))] px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-end justify-between border-b border-[hsl(var(--border))] pb-5"><div><p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[hsl(var(--accent))]">Field notes</p><h2 className="display-serif text-4xl text-[hsl(var(--foreground))]">Proof from the desk.</h2></div><span className="hidden text-xs font-bold uppercase tracking-[0.16em] text-[hsl(var(--muted-foreground))] sm:block">Student voices / 2023—24</span></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { name: "Priya S.", exam: "AIIMS Nursing 2023", quote: "TNC's structured notes and video lectures helped me score top rank in AIIMS Nursing exam." },
              { name: "Rahul M.", exam: "NORCET 2023", quote: "The faculty explains complex topics in simple terms. Best investment for nursing exam prep!" },
              { name: "Anjali K.", exam: "CHO 2023", quote: "E-notes are brilliant — concise, well-organized, and exam-focused. Cleared CHO in first attempt!" },
            ].map((t) => (
              <div key={t.name} className="border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
                <div className="flex gap-0.5 mb-3">
                  {[1,2,3,4,5].map((s) => <Star key={s} size={14} className="fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="display-serif mb-3 text-lg leading-relaxed text-[hsl(var(--foreground))]">"{t.quote}"</p>
                <div>
                  <div className="text-sm font-bold text-gray-900">{t.name}</div>
                  <div className="text-xs font-medium text-[hsl(var(--accent))]">{t.exam}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="tnc-brand-gradient text-white py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <div className="font-black text-lg mb-2">TNC Nursing Classes</div>
              <p className="text-white/70 text-sm leading-relaxed">
                India's trusted platform for nursing competitive exam preparation. Helping students achieve their dreams since 2019.
              </p>
            </div>
            <div>
              <div className="font-bold mb-3">Quick Links</div>
              <div className="space-y-1.5">
                {[
                  { path: "/", label: "Home" },
                  { path: "/courses", label: "Courses" },
                  { path: "/videos", label: "Videos" },
                  { path: "/enotes", label: "E-Notes" },
                ].map(({ path, label }) => (
                  <Link key={path} href={path} className="block text-white/70 hover:text-white text-sm transition-colors">
                    {label}
                  </Link>
                ))}
                <Link
                  href="/quiz"
                  className="block text-white/70 hover:text-white text-sm transition-colors text-left"
                >
                  Mock Tests
                </Link>
              </div>
            </div>
            <div>
              <div className="font-bold mb-3">Contact</div>
              <p className="text-white/70 text-sm">For support and queries, reach us through our Telegram group or email.</p>
            </div>
          </div>
          <div className="border-t border-white/20 pt-4 text-center text-xs text-white/50">
            © 2024 TNC Nursing Classes. All rights reserved.
          </div>
        </div>
      </footer>
    </Layout>
  );
}
