import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import logo from "./logo.svg?raw";
import talk from "./talk.json";

const SITE = "https://www.tokyodev.com";
const TALK_URL = "https://www.youtube.com/watch?v=Vu8re6q6psM";

const SHORTS = [
  {
    id: "short2-empty-shop",
    title: "The empty shop",
    note: "He spots a shop online that has been empty for decades, buys it, and comes back from a trip to a finished cafe.",
    from: [[300.6, 303.8], [378.0, 386.0], [390.0, 395.5], [396.9, 401.5], [606.1, 614.9]],
  },
  {
    id: "short1-liquor-license",
    title: "No liquor license",
    note: "The part that surprises people from North America: in Japan, a cafe can serve a beer without one.",
    from: [[873.8, 878.6], [916.1, 939.8]],
  },
  {
    id: "short3-not-for-coffee",
    title: "Not for the coffee",
    note: "Why he really opened it. A place for people to meet, the kind of thing you can’t get online.",
    from: [[1263.0, 1307.2], [1346.5, 1362.2]],
  },
];

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function Logo({ className }) {
  return <span className={`logo block ${className}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: logo }} />;
}

function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-indigo text-white text-[12px] sm:text-[13px] text-center py-1.5 px-3">
      Concept by Dhruv Paleja<span className="hidden sm:inline">,</span><span className="sm:hidden"> &middot;</span> not TokyoDev&rsquo;s official site<span className="hidden sm:inline"> or channel</span>
    </div>
  );
}

function Header() {
  return (
    <header className="mx-auto max-w-[1200px] px-5 sm:px-10 pt-12 sm:pt-14 flex items-center justify-between">
      <a href={SITE} aria-label="TokyoDev website" className="text-ink"><Logo className="w-[132px] sm:w-[150px]" /></a>
      <nav className="flex items-center gap-3 sm:gap-8 text-[15px] font-medium text-body">
        <a href="#shorts" className="hidden sm:inline hover:text-ink">The shorts</a>
        <a href="#talk" className="hidden sm:inline hover:text-ink">The whole talk</a>
        <a href="#me" className="hover:text-ink">Who made this</a>
      </nav>
    </header>
  );
}

/* The headline arrives the way the shorts' captions do: a few words at a time, with the indigo
   progress bar from the videos running underneath. */
const LINES = [["Your", "talks"], ["already", "have"], ["shorts", "inside."]];
function Hero() {
  const reduce = useReducedMotion();
  const vid = useRef(null);
  const [sound, setSound] = useState(false);
  const words = LINES.flat();
  const step = 0.22;
  const total = 0.3 + words.length * step;
  let k = -1;
  return (
    <section className="mx-auto max-w-[1200px] px-5 sm:px-10 pt-10 sm:pt-20 pb-16 sm:pb-24 grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-14 items-center">
      <div>
        <h1 className="font-black text-ink tracking-[-0.035em] leading-[0.98] text-[54px] sm:text-[84px] lg:text-[92px]">
          {LINES.map((line, li) => (
            <span key={li} className="block lg:whitespace-nowrap">
              {line.map((w) => {
                k += 1;
                return (
                  <motion.span key={w} className="inline-block mr-[0.22em]"
                    initial={reduce ? false : { opacity: 0, y: "0.35em" }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + k * step, duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}>{w}</motion.span>
                );
              })}
            </span>
          ))}
        </h1>
        <div className="mt-6 h-[6px] w-full max-w-[520px] bg-mist rounded-full overflow-hidden">
          <motion.div className="h-full bg-indigo origin-left" initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: total - 0.3, ease: "linear" }} />
        </div>
        <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: total, duration: 0.5 }}>
          <p className="mt-8 text-[19px] sm:text-[21px] leading-[1.55] text-body max-w-[34ch]">
            TokyoDev&rsquo;s YouTube has great meetup talks, and they are long. I took Chris Salzberg&rsquo;s cafe talk and cut three short videos from it, in your colours.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#shorts" className="bg-indigo hover:bg-indigo-dark text-white font-semibold text-[16px] px-6 py-3.5 rounded-md">Watch the three shorts</a>
            <a href="#talk" className="bg-mist hover:bg-line text-ink font-semibold text-[16px] px-6 py-3.5 rounded-md">Drag through the talk</a>
          </div>
        </motion.div>
      </div>
      <motion.div className="relative mx-auto w-full max-w-[380px]" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}>
        <video ref={vid} className="w-full aspect-[9/16] rounded-xl bg-ink object-cover shadow-[0_30px_60px_-20px_rgba(15,23,42,.45)]"
          src="./videos/short2-empty-shop.mp4" poster="./videos/short2-empty-shop.jpg" autoPlay={!reduce} muted loop playsInline />
        <button onClick={() => { const v = vid.current; v.muted = !v.muted; setSound(!v.muted); if (v.paused) v.play(); }}
          className="absolute bottom-4 right-4 bg-white/95 hover:bg-white text-ink text-[14px] font-semibold px-4 py-2 rounded-md">
          {sound ? "Sound off" : "Sound on"}
        </button>
      </motion.div>
    </section>
  );
}

function ShortCard({ s, playing, onPlay }) {
  const v = useRef(null);
  useEffect(() => { if (!playing && v.current && !v.current.paused) v.current.pause(); }, [playing]);
  const toggle = () => {
    const el = v.current;
    if (el.paused) { el.muted = false; el.play(); onPlay(); } else { el.pause(); }
  };
  return (
    <figure>
      <button onClick={toggle} className="group relative block w-full aspect-[9/16] rounded-xl overflow-hidden bg-black" aria-label={`Play ${s.title}`}>
        <video ref={v} className="w-full h-full object-cover" src={`./videos/${s.id}.mp4`} poster={`./videos/${s.id}.jpg`} playsInline preload="metadata"
          onEnded={(e) => { e.currentTarget.currentTime = 0; }} />
        {!playing && (
          <span className="absolute inset-0 grid place-items-center bg-ink/10 group-hover:bg-ink/0 transition-colors">
            <span className="w-16 h-16 rounded-full bg-white grid place-items-center shadow-lg">
              <svg viewBox="0 0 24 24" className="w-7 h-7 ml-1 fill-ink"><path d="M7 4.5v15l12-7.5z" /></svg>
            </span>
          </span>
        )}
      </button>
      <figcaption className="mt-5">
        <h3 className="text-white font-extrabold text-[22px] tracking-[-0.01em]">{s.title}</h3>
        <p className="mt-2 text-slate-300 text-[16px] leading-[1.55]">{s.note}</p>
        <p className="mt-2 text-slate-400 text-[14px]">Cut from {mmss(s.from[0][0])} to {mmss(s.from[s.from.length - 1][1])} of the talk</p>
      </figcaption>
    </figure>
  );
}

function Shorts() {
  const [on, setOn] = useState(null);
  return (
    <section id="shorts" className="bg-ink scroll-mt-8">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-10 py-20 sm:py-28">
        <h2 className="text-white font-black tracking-[-0.03em] text-[40px] sm:text-[60px] leading-[1.02] max-w-[16ch]">Three shorts from one talk.</h2>
        <p className="mt-5 text-slate-300 text-[18px] leading-[1.6] max-w-[56ch]">
          Each one keeps Chris&rsquo;s own words and slides. The captions are cleaned up by hand, the type is Inter, and every short ends by sending people to the full talk and to tokyodev.com.
        </p>
        <div className="mt-14 grid sm:grid-cols-3 gap-10 sm:gap-8">
          {SHORTS.map((s) => <ShortCard key={s.id} s={s} playing={on === s.id} onPlay={() => setOn(s.id)} />)}
        </div>
      </div>
    </section>
  );
}

/* The interactive part: the whole talk as one bar. Drag it and the slide and words at that moment
   show up. The indigo blocks are where the shorts were cut; tap one to jump there. */
function Talk() {
  const { dur, step, n, words } = talk;
  const [t, setT] = useState(300.6);
  const idx = Math.min(n - 1, Math.floor(t / step));
  const line = useMemo(() => {
    let i = words.findIndex((w) => w[0] >= t - 0.5);
    if (i < 0) return "";
    const out = [];
    for (; i < words.length && words[i][0] < t + 3.5; i++) out.push(words[i][1]);
    const s = out.join(" ").replace(/\b(\w+) \1\b/gi, "$1").replace(/[.,]+$/, "");
    return s.charAt(0).toUpperCase() + s.slice(1) + "…";
  }, [t, words]);
  const inShort = SHORTS.find((s) => s.from.some(([a, b]) => t >= a && t <= b));
  useEffect(() => { // warm the next few frames
    for (let j = 1; j <= 3; j++) { const im = new Image(); im.src = `./frames/t${String(Math.min(n, idx + 1 + j)).padStart(3, "0")}.webp`; }
  }, [idx, n]);
  return (
    <section id="talk" className="scroll-mt-8">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-10 py-20 sm:py-28">
        <h2 className="text-ink font-black tracking-[-0.03em] text-[40px] sm:text-[60px] leading-[1.02] max-w-[18ch]">Drag through the whole talk.</h2>
        <p className="mt-5 text-body text-[18px] leading-[1.6] max-w-[56ch]">
          Every slide from &ldquo;My Cafe Side Project&rdquo; is here. The indigo parts are where the shorts came from. Most of the talk is still waiting to be cut.
        </p>
        <div className="mt-12 grid lg:grid-cols-[1.6fr_1fr] gap-8 lg:gap-12 items-start">
          <div>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-mist border border-line">
              <img src={`./frames/t${String(idx + 1).padStart(3, "0")}.webp`} alt={`Slide from the talk at ${mmss(t)}`} className="w-full h-full object-cover" />
            </div>
            <div className="mt-5 relative">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[6px] rounded-full bg-line pointer-events-none" />
              {SHORTS.flatMap((s) => s.from.map(([a, b], j) => (
                <div key={s.id + j} className="absolute top-1/2 -translate-y-1/2 h-[6px] bg-indigo pointer-events-none"
                  style={{ left: `${(a / dur) * 100}%`, width: `${Math.max(0.5, ((b - a) / dur) * 100)}%` }} />
              )))}
              <input type="range" className="scrub relative" min={0} max={dur - 1} step={0.5} value={t}
                onChange={(e) => setT(+e.target.value)} aria-label="Position in the talk" aria-valuetext={mmss(t)} />
            </div>
            <div className="flex justify-between text-[14px] text-body tabular-nums"><span>{mmss(t)}</span><span>{mmss(dur)}</span></div>
          </div>
          <div className="lg:pt-2">
            <p className="text-[14px] font-semibold text-body">{inShort ? `In the short “${inShort.title}”` : "Not in a short yet"}</p>
            <p className="mt-3 text-ink text-[22px] sm:text-[26px] leading-[1.35] font-semibold min-h-[5.4em]">&ldquo;{line}&rdquo;</p>
            <p className="mt-2 text-[13px] text-slate-400">Words from YouTube&rsquo;s automatic captions, so a few may be off.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {SHORTS.map((s) => (
                <button key={s.id} onClick={() => setT(s.from[0][0])}
                  className={`text-[15px] font-semibold px-4 py-2.5 rounded-md border ${inShort?.id === s.id ? "bg-indigo border-indigo text-white" : "border-line text-ink hover:border-indigo"}`}>
                  {s.title}
                </button>
              ))}
            </div>
            <a href={TALK_URL} className="mt-8 inline-block text-indigo font-semibold hover:underline">Watch the full talk on YouTube</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Me() {
  return (
    <section id="me" className="bg-mist scroll-mt-8">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-10 py-20 sm:py-28 grid lg:grid-cols-[1fr_1.2fr] gap-10">
        <h2 className="text-ink font-black tracking-[-0.03em] text-[40px] sm:text-[60px] leading-[1.02]">Hi, I&rsquo;m Dhruv.</h2>
        <div className="text-[18px] sm:text-[19px] leading-[1.65] text-body space-y-5 max-w-[56ch]">
          <p>I&rsquo;m 20 and I live in Mumbai. I build websites, cut videos, and work on SEO and ads. Our astrology app at Soul Yatri is used by 5,000 astrologers.</p>
          <p>I made this because your talks are full of stories people would stop scrolling for, and right now they only live as long videos. I&rsquo;d love to cut the rest of them like this, and help more people find your articles and the developer survey.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2 pt-2 font-semibold">
            <a className="text-indigo hover:underline" href="https://dhruvpaleja.vercel.app">My work</a>
            <a className="text-indigo hover:underline" href="https://www.youtube.com/@dhruvpaleja4090">YouTube</a>
            <a className="text-indigo hover:underline" href="https://x.com/dhruvpaleja_19">X</a>
            <a className="text-indigo hover:underline" href="https://www.instagram.com/dhruvpaleja19/">Instagram</a>
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-slate-400">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-10 py-10 grid sm:grid-cols-[160px_1fr] gap-6 items-start text-[13px] leading-[1.6]">
        <Logo className="w-[130px] text-white" />
        <p>
          Unofficial concept by Dhruv Paleja. Not made by, endorsed by, or affiliated with TokyoDev. The talk &ldquo;My Cafe Side Project&rdquo;
          is by Chris Salzberg and was published on TokyoDev&rsquo;s YouTube; the footage, slides and logo belong to their owners and are used
          here only to show the idea. Nothing on this page sells anything or collects data.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.12 });
    let id; const raf = (t) => { l.raf(t); id = requestAnimationFrame(raf); }; id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);
  return (
    <>
      <Strip />
      <Header />
      <Hero />
      <Shorts />
      <Talk />
      <Me />
      <Footer />
    </>
  );
}
