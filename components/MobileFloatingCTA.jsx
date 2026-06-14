import Link from "next/link";

export default function MobileFloatingCTA() {
  return (
    <Link
      href="#contact"
      className="fixed bottom-6 right-5 z-[999] md:hidden inline-flex items-center justify-center px-5 py-3.5 rounded-full font-semibold text-sm text-black shadow-lg transition-transform active:scale-95"
      style={{
        background: "linear-gradient(135deg, #F5A623 0%, #FF6B00 100%)",
        boxShadow: "0 8px 24px rgba(245, 166, 35, 0.4)",
      }}
    >
      🔥 Join the Challenge
    </Link>
  );
}
