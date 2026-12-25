import { FaWhatsapp } from "react-icons/fa";

const FloatingWhatsApp = () => (
  <a
    href="https://wa.me/91662233856"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with us on WhatsApp at +91 662233856"
    className="fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_28px_rgba(37,211,102,.4)] transition-transform hover:scale-110 hover:bg-[#20bd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
  >
    <FaWhatsapp size={30} aria-hidden="true" />
  </a>
);

export default FloatingWhatsApp;
