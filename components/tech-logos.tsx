import type { ReactNode } from "react";

// Logos de marca (SVG en línea) + color, para los badges de tecnología.
export type Tech = { name: string; color: string; icon: ReactNode };

const s = 15;

export const TECH: Record<string, Tech> = {
  "Next.js": {
    name: "Next.js",
    color: "var(--ink)",
    icon: (
      <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="11" fill="currentColor" />
        <path d="M8 7.5v9M8 7.5l7.5 9M16 7.5v6" stroke="var(--bg2)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  React: {
    name: "React",
    color: "#61DAFB",
    icon: (
      <svg width={s} height={s} viewBox="-12 -11 24 22" aria-hidden fill="none">
        <circle r="2.1" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  TypeScript: {
    name: "TypeScript",
    color: "#3178C6",
    icon: (
      <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden>
        <rect width="24" height="24" rx="3" fill="currentColor" />
        <text x="12" y="17" textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="700" fill="#fff">TS</text>
      </svg>
    ),
  },
  "Tailwind CSS": {
    name: "Tailwind CSS",
    color: "#38BDF8",
    icon: (
      <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C13.4 10.85 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.6 7.15 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.4 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.6 13.15 9.47 12 7 12Z" />
      </svg>
    ),
  },
  Firebase: {
    name: "Firebase",
    color: "#FFCA28",
    icon: (
      <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="M4.5 18.5 8 4.2c.15-.6.95-.7 1.24-.16L18 20 4.5 18.5Z" opacity=".7" />
        <path d="M4.5 18.5 19 20l-8 4.4c-.5.3-1.1.3-1.6 0L4.5 18.5Z" />
      </svg>
    ),
  },
  "Node.js": {
    name: "Node.js",
    color: "#539E43",
    icon: (
      <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="M12 2.2 3.5 7v10L12 21.8 20.5 17V7L12 2.2Z" />
      </svg>
    ),
  },
  "Mercado Pago": {
    name: "Mercado Pago",
    color: "#00AEEF",
    icon: (
      <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2.5" y="6" width="19" height="12" rx="2.5" />
        <path d="M2.5 10h19" />
      </svg>
    ),
  },
  Vercel: {
    name: "Vercel",
    color: "var(--ink)",
    icon: (
      <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden>
        <path d="M12 3l10 18H2L12 3Z" fill="currentColor" />
      </svg>
    ),
  },
  Cloudinary: {
    name: "Cloudinary",
    color: "#3448C5",
    icon: (
      <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="M7.2 19a4.2 4.2 0 0 1-.7-8.34A5.3 5.3 0 0 1 16.7 9.4a3.8 3.8 0 0 1 .8 7.5V19H7.2Z" />
      </svg>
    ),
  },
  "Framer Motion": {
    name: "Framer Motion",
    color: "#F24E1E",
    icon: (
      <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="M5 2h14v7h-7zM5 9h7l7 7h-7v7l-7-7z" />
      </svg>
    ),
  },
  "Claude Code": {
    name: "Claude Code",
    color: "#D97757",
    icon: (
      <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
      </svg>
    ),
  },
  VPS: {
    name: "VPS",
    color: "#34d399",
    icon: (
      <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="7" rx="1.6" />
        <rect x="3" y="13" width="18" height="7" rx="1.6" />
        <path d="M7 7.5h.01M7 16.5h.01" />
      </svg>
    ),
  },
};

export function getTech(name: string): Tech {
  // Reserva: color de texto tenue que funciona en tema claro y oscuro.
  return TECH[name] ?? { name, color: "var(--faint)", icon: null };
}
