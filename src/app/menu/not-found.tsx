import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function MenuNotFound() {
  return <main className="grid min-h-screen place-items-center bg-obsidian px-6 text-center text-sand"><div><h1 className="font-display text-4xl">Menu unavailable</h1><p className="mt-3 text-sand/60">Please return to the restaurant website and try again.</p><Link href="/" className="mt-6 inline-flex items-center gap-2 text-gold"><ArrowLeft size={16} /> Back to website</Link></div></main>;
}
