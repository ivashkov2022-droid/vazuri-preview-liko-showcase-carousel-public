"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";

const scenes = [
  { image: "/images/port-9-1.jpg", title: "NIGHT SIGNALS", chapter: "Opening performance", color: "#8d74ff" },
  { image: "/images/port-1-5.jpg", title: "COMMON BODY", chapter: "Live assembly", color: "#ffb5c8" },
  { image: "/images/port-7-4.jpg", title: "RED FIELD", chapter: "Moving image", color: "#ff4b35" },
  { image: "/images/port-8-3.jpg", title: "ROOT SYSTEMS", chapter: "Sound installation", color: "#d8ff45" },
];

const program = {
  "THU 05": [
    ["18:30", "THE APERTURE", "Light theatre / Hall A"],
    ["20:40", "NIGHT SIGNALS", "Live performance / Main stage"],
    ["23:10", "SLOW FREQUENCIES", "Spatial sound / Tunnel 4"],
  ],
  "FRI 06": [
    ["17:20", "ROOT SYSTEMS", "Sound installation / Courtyard"],
    ["19:30", "COMMON BODY", "Participatory work / Hall B"],
    ["22:40", "AFTERIMAGE", "Film + live score / Main stage"],
  ],
  "SAT 07": [
    ["16:00", "SOFT MACHINE", "Expanded cinema / Hall A"],
    ["19:10", "RED FIELD", "Moving image / East wall"],
    ["23:50", "NO FIXED POINT", "AV set / Main stage"],
  ],
  "SUN 08": [
    ["15:30", "LISTENING GARDEN", "Open studio / Courtyard"],
    ["18:40", "SHARED WEATHER", "Film essay / Hall B"],
    ["21:20", "LAST LIGHT", "Closing performance / Roof"],
  ],
};

export default function Home() {
  const [active, setActive] = useState(0);
  const [day, setDay] = useState<keyof typeof program>("THU 05");
  const [briefOpen, setBriefOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const venueRef = useRef<HTMLElement>(null);
  const prompted = useRef(false);
  const scene = scenes[active];
  const move = (delta: number) => setActive((index) => (index + delta + scenes.length) % scenes.length);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBriefOpen(false);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const node = venueRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !prompted.current) {
          prompted.current = true;
          window.setTimeout(() => setBriefOpen(true), 1000);
        }
      },
      { threshold: 0.55 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main>
      <header>
        <a className="logo" href="#top">LIMINAL<span>°26</span></a>
        <p>Festival of moving image & sound<br />05—08 September / Moscow</p>
        <button className="pass-link" onClick={() => setBriefOpen(true)}>Project access ↘</button>
      </header>

      <section className="hero" id="top" style={{ "--accent": scene.color } as React.CSSProperties}>
        {scenes.map((item, index) => (
          <Image className={active === index ? "scene visible" : "scene"} key={item.title} src={item.image} alt={item.title} fill priority={index === 0} sizes="100vw" />
        ))}
        <div className="shade" />
        <div className="frame-number">{String(active + 1).padStart(2, "0")}</div>
        <div className="hero-copy">
          <p>{scene.chapter} / 20:40—22:10</p>
          <h1>{scene.title}</h1>
          <div className="hero-meta">
            <span>Four nights between<br />the real and imagined.</span>
            <a href="#program">Enter the program ↗</a>
          </div>
        </div>
        <div className="carousel-controls">
          <button onClick={() => move(-1)} aria-label="Previous scene">←</button>
          <div className="progress"><i style={{ width: `${((active + 1) / scenes.length) * 100}%` }} /></div>
          <span>{active + 1} / {scenes.length}</span>
          <button onClick={() => move(1)} aria-label="Next scene">→</button>
        </div>
      </section>

      <section className="program-section" id="program">
        <div className="program-heading">
          <p className="eyebrow">01 / Live program</p>
          <h2>TIME IS<br />THE <em>MATERIAL.</em></h2>
          <div className="program-stats"><b>27</b><span>Artists across<br />9 countries</span></div>
        </div>
        <div className="day-tabs" role="tablist" aria-label="Festival days">
          {(Object.keys(program) as (keyof typeof program)[]).map((item) => (
            <button className={day === item ? "active" : ""} role="tab" aria-selected={day === item} key={item} onClick={() => setDay(item)}>{item}</button>
          ))}
        </div>
        <div className="schedule">
          <div className="schedule-art">
            <Image src="/images/port-5-5.jpg" alt="Festival artist portrait" fill sizes="(max-width: 850px) 100vw, 34vw" />
            <span>DAY {String((Object.keys(program) as string[]).indexOf(day) + 1).padStart(2, "0")}</span>
          </div>
          <div className="schedule-list">
            {program[day].map(([time, title, place], index) => (
              <article key={title}>
                <time>{time}</time>
                <div><h3>{title}</h3><p>{place}</p></div>
                <span>0{index + 1}</span>
                <button onClick={() => setBriefOpen(true)} aria-label={`Open ${title}`}>↗</button>
              </article>
            ))}
            <div className="day-note"><span>One pass / all venues</span><b>05–08 SEP 2026</b></div>
          </div>
        </div>
      </section>

      <section className="venue-section" id="venue" ref={venueRef}>
        <Image className="venue-image" src="/images/port-8-3.jpg" alt="Lakeside cultural landscape" fill sizes="100vw" />
        <div className="venue-wash" />
        <div className="venue-copy">
          <p className="eyebrow">02 / City as instrument</p>
          <h2>NO SINGLE<br />STAGE.</h2>
          <p>Warehouses, courtyards, tunnels and rooftops become one continuous field for four nights.</p>
          <button onClick={() => setBriefOpen(true)}>Explore the full experience ↗</button>
        </div>
        <div className="venue-card">
          <div className="venue-mark">L°</div>
          <p>MAIN FIELD</p>
          <h3>GES–2<br />ART YARD</h3>
          <dl>
            <div><dt>Doors</dt><dd>15:00</dd></div>
            <div><dt>Last entry</dt><dd>23:30</dd></div>
            <div><dt>Coordinates</dt><dd>55.7412° N</dd></div>
          </dl>
          <span>Route 01 / Moscow River</span>
        </div>
        <div className="venue-counter">04</div>
      </section>

      <footer>
        <p>LIMINAL°26 / MOVING IMAGE & SOUND</p>
        <button onClick={() => setBriefOpen(true)}>Create an experience like this ↗</button>
      </footer>

      {briefOpen && (
        <div className="modal-shell" role="dialog" aria-modal="true" aria-labelledby="brief-title">
          <button className="modal-backdrop" onClick={() => setBriefOpen(false)} aria-label="Close form" />
          <div className="brief-modal">
            <button className="modal-close" onClick={() => setBriefOpen(false)} aria-label="Close form">×</button>
            <div className="access-pass">
              <div className="pass-top"><span>VZR / ACCESS</span><b>03</b></div>
              <h2>YOUR NEXT<br />AUDIENCE<br /><em>IS WAITING.</em></h2>
              <div className="barcode" aria-hidden="true" />
              <p>Strategy / Experience / Digital</p>
            </div>
            <div className="brief-form">
              {sent ? (
                <div className="sent-state">
                  <p>Access confirmed / 026</p>
                  <h2>YOU&apos;RE<br />ON THE LIST.</h2>
                  <span>We will send selected full cases and a direction for your project.</span>
                  <button onClick={() => setBriefOpen(false)}>Return to festival ↗</button>
                </div>
              ) : (
                <form onSubmit={submit}>
                  <p className="form-kicker">Full cases + a first project thought</p>
                  <h2 id="brief-title">WANT THE<br />FULL EXPERIENCE?</h2>
                  <p className="form-intro">Leave your coordinates. We&apos;ll send more selected work and show how your idea can move.</p>
                  <label><span>01 / Name</span><input name="name" placeholder="Name or company" required /></label>
                  <label><span>02 / Contact</span><input name="contact" placeholder="Email or Telegram" required /></label>
                  <label><span>03 / Experience</span><select name="type" defaultValue="Campaign website"><option>Campaign website</option><option>Brand experience</option><option>Product launch</option><option>Cultural project</option></select></label>
                  <button className="send-button" type="submit">Request access <b>↗</b></button>
                  <small>No automated sequence. A real person will reply.</small>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
