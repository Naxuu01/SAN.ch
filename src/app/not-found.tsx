import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <span className="font-(family-name:--font-space-mono) text-[#D63F5E] text-xs uppercase tracking-widest font-bold mb-6">
        404
      </span>
      <h1 className="font-(family-name:--font-space-mono) text-3xl sm:text-4xl font-bold text-[#ededed] mb-4 text-center">
        Page introuvable.
      </h1>
      <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm mb-10 text-center">
        Cette page n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="font-(family-name:--font-dm-sans) bg-[#D63F5E] text-white px-6 py-3 text-sm font-medium hover:bg-[#bf3553] transition-colors"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
