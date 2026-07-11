/** Accessible SVG icon components */

const strokeDefaults = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function IconCctv(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M4 16v-2" />
      <path d="M4 14h2" />
      <path d="M6 12h11a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5v-1A1.5 1.5 0 0 1 6 12z" />
      <circle cx="19.5" cy="14.5" r="2" />
      <circle cx="19.5" cy="14.5" r="0.75" />
    </svg>
  );
}

export function IconLock(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <rect x="9" y="11" width="6" height="5" rx="1" />
      <path d="M10 11V9a2 2 0 0 1 4 0v2" />
    </svg>
  );
}

export function IconIntercom(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </svg>
  );
}

export function IconShield(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <rect x="9" y="11" width="6" height="5" rx="1" />
      <path d="M10 11V9a2 2 0 0 1 4 0v2" />
    </svg>
  );
}

export function IconConsulting(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function IconCloud(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M7 18a4 4 0 0 1 0-8 4.5 4.5 0 0 1 8.5-1.3A3.5 3.5 0 0 1 18 14.5 3 3 0 0 1 17 18H7z" />
      <path d="M12 9v6" />
      <path d="M9.5 10.5 12 8l2.5 2.5" />
      <path d="M9.5 13.5 12 16l2.5-2.5" />
    </svg>
  );
}

export function IconMicrosoft365(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="service-icon--brand"
      {...props}
    >
      <path fill="#0057D9" d="M12 2.5 19.5 7v10L12 21.5 4.5 17V7z" />
      <path fill="#00C2FF" d="M12 5.5 16.5 8.25v7.5L12 18.5 7.5 15.75V8.25z" />
      <path fill="#7B3FF2" d="M12 8.25 14.25 9.75v4.5L12 15.75 9.75 14.25v-4.5z" />
    </svg>
  );
}

export function IconCoreView(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <circle cx="9" cy="12" r="3.5" />
      <circle cx="15" cy="12" r="3.5" />
    </svg>
  );
}

export function IconIdentity(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <rect x="9" y="11" width="6" height="5" rx="1" />
      <path d="M10 11V9a2 2 0 0 1 4 0v2" />
    </svg>
  );
}

export function IconServer(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  );
}

export function IconExpertTeam(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <polyline points="16 11 18 13 22 9" />
    </svg>
  );
}

export function IconProvenSolutions(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function IconFastResponse(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export function IconMeasurableResults(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  );
}

export function IconPhone(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function IconLocation(props) {
  return (
    <svg {...strokeDefaults} {...props}>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function IconWhatsApp(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      width="20"
      height="20"
      aria-hidden="true"
      {...props}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

/** Map icon keys from content data to components */
const ICON_MAP = {
  cctv: IconCctv,
  lock: IconLock,
  intercom: IconIntercom,
  shield: IconShield,
  consulting: IconConsulting,
  cloud: IconCloud,
  microsoft365: IconMicrosoft365,
  coreview: IconCoreView,
  identity: IconIdentity,
  server: IconServer,
  expertTeam: IconExpertTeam,
  provenSolutions: IconProvenSolutions,
  fastResponse: IconFastResponse,
  measurableResults: IconMeasurableResults,
};

export function ServiceIcon({ name, ...props }) {
  const Icon = ICON_MAP[name];
  return Icon ? <Icon {...props} /> : null;
}

export function ValueIcon({ name, ...props }) {
  const Icon = ICON_MAP[name];
  return Icon ? <Icon {...props} /> : null;
}
