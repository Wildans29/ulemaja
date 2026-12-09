import Sprig from "./Sprig";
import { Countdown } from "../../shared/Countdown";
import { dateLabel, type InvitationData } from "../../types";

export function BotanicalOrnament({ className = "", variant = "sage" }: { className?: string; variant?: "sage" | "gold" | "light" }) {
  const colors = {
    sage: {
      stem: "#788D73",
      leaf: "#A8B49B",
      flower: "#B99A69",
    },
    gold: {
      stem: "#B99A69",
      leaf: "#C8B58E",
      flower: "#D8BE91",
    },
    light: {
      stem: "#D4C8AE",
      leaf: "#A7B69E",
      flower: "#E0C99D",
    },
  };

  const color = colors[variant];

  return (
    <svg viewBox="0 0 360 520" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={`botanical-ornament ${className}`}>
      {/* Main branches */}
      <g stroke={color.stem} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M25 490 C95 400 100 300 170 220 C220 160 270 100 330 25" />
        <path d="M92 405 C55 345 35 285 32 220" />
        <path d="M145 300 C210 310 260 290 310 245" />
        <path d="M204 175 C180 125 177 85 190 45" />
        <path d="M65 455 C115 440 150 450 180 480" />
      </g>

      {/* Eucalyptus leaves */}
      <g fill={color.leaf} fillOpacity=".62" stroke={color.stem} strokeWidth="1.2">
        <ellipse cx="55" cy="295" rx="16" ry="34" transform="rotate(-43 55 295)" />
        <ellipse cx="29" cy="252" rx="14" ry="30" transform="rotate(-25 29 252)" />
        <ellipse cx="82" cy="350" rx="17" ry="32" transform="rotate(-48 82 350)" />

        <ellipse cx="123" cy="333" rx="15" ry="34" transform="rotate(48 123 333)" />
        <ellipse cx="151" cy="279" rx="17" ry="32" transform="rotate(45 151 279)" />
        <ellipse cx="193" cy="242" rx="16" ry="33" transform="rotate(50 193 242)" />

        <ellipse cx="240" cy="285" rx="15" ry="34" transform="rotate(76 240 285)" />
        <ellipse cx="281" cy="265" rx="14" ry="30" transform="rotate(70 281 265)" />

        <ellipse cx="183" cy="117" rx="15" ry="32" transform="rotate(-25 183 117)" />
        <ellipse cx="211" cy="150" rx="14" ry="29" transform="rotate(35 211 150)" />

        <ellipse cx="265" cy="94" rx="15" ry="34" transform="rotate(45 265 94)" />
        <ellipse cx="302" cy="51" rx="14" ry="29" transform="rotate(42 302 51)" />
      </g>

      {/* Fine leaf details */}
      <g stroke={color.stem} strokeWidth="1" strokeLinecap="round" opacity=".7">
        <path d="M55 295 L25 260" />
        <path d="M82 350 L123 333" />
        <path d="M151 279 L193 242" />
        <path d="M240 285 L281 265" />
        <path d="M183 117 L211 150" />
        <path d="M265 94 L302 51" />
      </g>

      {/* Small botanical flowers */}
      <g fill={color.flower} fillOpacity=".85" stroke={color.flower} strokeWidth="1">
        <circle cx="315" cy="178" r="4" />
        <circle cx="326" cy="167" r="4" />
        <circle cx="337" cy="179" r="4" />
        <circle cx="326" cy="190" r="4" />
        <circle cx="326" cy="178" r="3" />

        <circle cx="95" cy="120" r="4" />
        <circle cx="106" cy="109" r="4" />
        <circle cx="117" cy="121" r="4" />
        <circle cx="106" cy="132" r="4" />
        <circle cx="106" cy="120" r="3" />
      </g>

      {/* Small finishing details */}
      <g stroke={color.flower} strokeWidth="1.3" opacity=".8">
        <path d="M20 470 C35 450 48 440 70 435" />
        <path d="M295 215 C310 195 325 190 344 185" />
        <path d="M170 220 C145 190 135 165 137 140" />
      </g>
    </svg>
  );
}

export function BotanicalDivider() {
  return (
    <div className="botanical-divider" aria-hidden="true">
      <span><Sprig /></span>
    </div>
  );
}

export function BotanicalHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="relative z-10 mx-auto max-w-2xl text-center">
      <p className="botanical-eyebrow">{eyebrow}</p>
      <h2 className="botanical-heading mt-5 text-4xl text-[#263B32] md:text-5xl">{title}</h2>
      <BotanicalDivider />
      {subtitle && <p className="mx-auto max-w-lg text-xs leading-8 text-[#827D70] md:text-sm">{subtitle}</p>}
    </div>
  );
}

function AnimatedNumber({ value }: { value: number }) {
  return (
    <span key={value} className="inline-block tabular-nums animate-[botanicalNumber_0.45s_ease-out]">
      {String(value).padStart(2, "0")}
    </span>
  );
}
export function BotanicalCountdown({ data }: { data: InvitationData }) {
  return <Countdown date={data.eventDate} end={data.eventEnd} timeZone={data.timeZone}>{countdown => (
    <section className="reveal-on-scroll luxury-dark botanical-decoration px-5 py-28 text-center text-[#F8F5EC]">
      <BotanicalOrnament variant="light" className="botanical-ornament--top-right" />
      <BotanicalOrnament variant="gold" className="botanical-ornament--bottom-left" />
      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="botanical-eyebrow !text-[#D1B987]">COUNTING DOWN TO OUR SPECIAL DAY</p>

        <h2 className="mt-7 font-serif text-4xl md:text-5xl">The Big Day</h2>

        <p className="mt-5 text-xs text-[#C5C8BC]">Hari bahagia yang telah kami nantikan.</p>

        <div role="timer" aria-label="Waktu menuju akad nikah" className="mx-auto mt-14 grid grid-cols-4 gap-2 sm:gap-4">
          {[
            { label: "HARI", value: countdown.days },
            { label: "JAM", value: countdown.hours },
            { label: "MENIT", value: countdown.minutes },
            { label: "DETIK", value: countdown.seconds },
          ].map((item) => (
            <div key={item.label} className="botanical-card !border-[#C6AD7C]/40 !bg-white/[0.05] px-1 py-7 sm:py-9">
              <p className="font-serif text-3xl text-[#E1C99C] sm:text-5xl">
                <AnimatedNumber value={item.value} />
              </p>

              <p className="mt-4 text-[8px] tracking-[2px] text-[#E5DDCD]">{item.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-[10px] tracking-[3px] text-[#D9C49A]">{dateLabel(data).toUpperCase()}</p>

        <BotanicalDivider />
      </div>
    </section>
  )}</Countdown>;
}

