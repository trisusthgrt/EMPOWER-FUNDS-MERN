import { Globe2, Quote, ShieldCheck, Sparkles } from "lucide-react";
import BrandMark from "../../../components/common/brand-mark";

function WelcomeContent() {
  const highlights = [
    {
      icon: <ShieldCheck size={18} className="text-[#F29F7E]" />,
      title: "Verified & transparent",
      description: "Every contribution is tracked and routed securely through Stripe.",
    },
    {
      icon: <Globe2 size={18} className="text-[#F29F7E]" />,
      title: "Community-driven causes",
      description: "Support education, health, environment, and human rights worldwide.",
    },
    {
      icon: <Sparkles size={18} className="text-[#F29F7E]" />,
      title: "Real-time impact reports",
      description: "Follow campaign progress and review your personal giving history.",
    },
  ];

  return (
    <div className="relative h-full w-full bg-primary overflow-hidden flex flex-col justify-between p-10 xl:p-14 text-white">
      {/* Decorative layers */}
      <div className="ef-grid-pattern absolute inset-0 opacity-60 pointer-events-none" />
      <div
        className="absolute -top-28 -right-24 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(212, 101, 62, 0.28) 0%, rgba(212, 101, 62, 0) 70%)",
        }}
      />
      <div
        className="absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0) 70%)",
        }}
      />

      {/* Top Brand */}
      <div className="relative z-10">
        <BrandMark variant="light" size="lg" />
      </div>

      {/* Main Message */}
      <div className="relative z-10 my-10 max-w-lg">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F29F7E] mb-4">
          Collective Generosity Platform
        </p>
        <h2 className="font-display text-4xl xl:text-5xl font-semibold leading-[1.12] tracking-tight text-white">
          Small acts of giving create lasting change.
        </h2>
        <p className="text-sm xl:text-base text-white/75 mt-5 leading-relaxed">
          Discover vetted campaigns, track every dollar raised in real time, and
          build a measurable legacy of impact alongside a caring global community.
        </p>

        <div className="mt-9 flex flex-col gap-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-sm"
            >
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                <p className="text-xs text-white/70 mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Quote */}
      <div className="relative z-10 border-t border-white/15 pt-6 max-w-lg">
        <div className="flex items-start gap-3">
          <Quote size={18} className="text-[#F29F7E] shrink-0 mt-0.5" />
          <div>
            <p className="font-display text-base italic text-white/90 leading-relaxed">
              “Happiness doesn’t result from what we get, but from what we give.”
            </p>
            <p className="text-xs text-white/55 mt-1.5">— Ben Carson</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomeContent;
