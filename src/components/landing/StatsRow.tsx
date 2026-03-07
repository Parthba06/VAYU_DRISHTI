import { useEffect, useRef, useState } from "react";

function AnimatedNumber({ value, suffix = "" }: { value: string; suffix?: string }) {
  return <span className="gradient-text font-display font-extrabold text-3xl lg:text-4xl">{value}{suffix}</span>;
}

export default function StatsRow() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: "3+", desc: "Sectors tracked in real-time", sub: "Industry · Transport · Energy" },
    { number: "87%", desc: "Forecast accuracy achieved", sub: "Facebook Prophet 30/60/90-day" },
    { number: "∞", desc: "Immutable blockchain records", sub: "Polygon network + IPFS archive" },
    { number: "0–100", desc: "Daily compliance score", sub: "A/B/C/D/F public grade system" },
  ];

  return (
    <section ref={ref} className="py-12 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div
              key={i}
              className={`card-dashboard p-6 border-t-[3px] border-t-primary transition-all ${visible ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.1}s`, animationFillMode: "forwards" }}
            >
              <AnimatedNumber value={s.number} />
              <p className="text-sm font-semibold text-foreground mt-2">{s.desc}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
