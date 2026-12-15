import { waLink } from "../data/site.js";

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-30 rounded-full bg-[#25d366] px-5 py-3 text-[15px] font-medium text-[#06301a] shadow-lg shadow-black/25 transition-transform hover:scale-105"
    >
      💬 Chat with us
    </a>
  );
}
