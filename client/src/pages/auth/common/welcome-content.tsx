import { Globe2, Quote, ShieldCheck, Sparkles } from "lucide-react";
import BrandMark from "../../../components/common/brand-mark";

function WelcomeContent() {
  const highlights = [
    {
      icon: <ShieldCheck size={17} className="text-[#F29F7E]" />,
      title: "Verified & transparent",
      description: "Every contribution is tracked and routed securely through Stripe.",
    },
    {
      icon: <Globe2 size={17} className="text-[#F29F7E]" />,
      title: "Community-driven causes",
      description: "Support education, health, environment, and human rights worldwide.",
    },
    {
      icon: <Sparkles size={17} className="text-[#F29F7E]" />,
      title: "Real-time impact reports",
      description: "Follow campaign progress and review your personal giving history.",
    },
  ];

  return (
    <div className="relative h-full w-full bg-primary overflow-hidden flex flex-col justify-between p-8 xl:p-11 text-white">
      {/* Decorative layers */}
      <div className="ef-grid-pattern absolute inset-0 opacity-60 pointer-events-none" />
      <div
        className="absolute -top-28 -right-24 w-96 h-96 rounded-full pointer-events-none ef-float-orb-1"
        style={{
          background:
            "radial-gradient(circle, rgba(212, 101, 62, 0.3) 0%, rgba(212, 101, 62, 0) 70%)",
        }}
      />
      <div
        className="absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full pointer-events-none ef-float-orb-2"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0) 70%)",
        }}
      />

      {/* Top Brand */}
      <div className="relative z-10 shrink-0 ef-fade-up" style={{ animationDelay: "40ms" }}>
        <BrandMark variant="light" size="md" />
      </div>

      {/* Main Message */}
      <div className="relative z-10 my-4 xl:my-6 max-w-lg">
        <p
          className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F29F7E] mb-3 ef-fade-up"
          style={{ animationDelay: "120ms" }}
        >
          Collective Generosity Platform
        </p>
        <h2
          className="font-display text-3xl xl:text-[42px] font-semibold leading-[1.12] tracking-tight text-white ef-fade-up"
          style={{ animationDelay: "190ms" }}
        >
          Small acts of giving create lasting change.
        </h2>
        <p
          className="text-sm text-white/75 mt-3.5 leading-relaxed ef-fade-up"
          style={{ animationDelay: "260ms" }}
        >
          Discover vetted campaigns, track every dollar raised in real time, and
          build a measurable legacy of impact alongside a caring global community.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              style={{ ["--stagger-index" as string]: index + 5 }}
              className="group flex items-start gap-3 p-3 rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur-sm ef-stagger-item transition-all duration-300 hover:bg-white/[0.11] hover:border-white/25 hover:translate-x-1"
            >
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5 ef-icon-pop">
                {item.icon}
              </div>
              <div>
                <h3 className="text-[13px] font-semibold text-white leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-white/70 mt-0.5 leading-snug">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Quote */}
      <div
        className="relative z-10 border-t border-white/15 pt-4 max-w-lg shrink-0 ef-fade-up"
        style={{ animationDelay: "520ms" }}
      >
        <div className="flex items-start gap-2.5">
          <Quote size={16} className="text-[#F29F7E] shrink-0 mt-0.5" />
          <div>
            <p className="font-display text-sm xl:text-[15px] italic text-white/90 leading-snug">
              “Happiness doesn’t result from what we get, but from what we give.”
            </p>
            <p className="text-[11px] text-white/55 mt-1">— Ben Carson</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomeContent;
