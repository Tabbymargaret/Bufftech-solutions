import { SITE } from "../data/content";
import { IconWhatsApp } from "../icons";

export default function WhatsAppFloat() {
  const handleClick = () => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "whatsapp_reachout", { transport_type: "beacon" });
    }
  };

  return (
    <a
      href={SITE.whatsappHref}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-secure-green text-white shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-[#009966] hover:shadow-xl"
    >
      <IconWhatsApp className="h-7 w-7" />
    </a>
  );
}
