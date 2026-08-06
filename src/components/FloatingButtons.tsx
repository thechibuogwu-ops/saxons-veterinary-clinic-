import { Phone } from "lucide-react";
import { SITE } from "../data/site";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className}>
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.594 4.466 1.72 6.412L3.2 28.8l6.564-1.686a12.74 12.74 0 0 0 6.24 1.606h.006c7.058 0 12.798-5.74 12.798-12.8s-5.74-12.72-12.804-12.72zm0 23.36h-.004a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-3.896 1 1.04-3.79-.254-.39a10.55 10.55 0 0 1-1.634-5.67c0-5.86 4.78-10.64 10.644-10.64 2.842 0 5.512 1.11 7.52 3.118a10.57 10.57 0 0 1 3.114 7.526c0 5.862-4.878 10.556-10.738 10.556zm5.83-7.95c-.32-.16-1.888-.932-2.18-1.038-.292-.108-.506-.16-.718.16-.212.32-.824 1.038-1.01 1.25-.186.214-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.586-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.374.48-.56.16-.186.212-.32.32-.532.106-.214.052-.4-.028-.56-.08-.16-.718-1.732-.984-2.372-.26-.622-.522-.538-.718-.548l-.612-.01c-.212 0-.558.08-.85.4-.292.32-1.116 1.09-1.116 2.66s1.142 3.086 1.302 3.3c.16.212 2.248 3.432 5.446 4.812.762.328 1.356.524 1.82.672.764.242 1.46.208 2.01.126.612-.09 1.888-.772 2.154-1.518.266-.746.266-1.386.186-1.518-.078-.134-.292-.214-.612-.374z" />
    </svg>
  );
}

export default function FloatingButtons() {
  return (
    <>
      {/* Floating WhatsApp button */}
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="whatsapp-pulse fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110 sm:bottom-7 sm:right-7"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>

      {/* Click-to-call on mobile */}
      <a
        href={`tel:${SITE.phoneRaw}`}
        aria-label="Call Saxons Veterinary Clinic"
        className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-primary/40 transition hover:scale-110 lg:hidden"
      >
        <Phone className="h-6 w-6" />
      </a>
    </>
  );
}
