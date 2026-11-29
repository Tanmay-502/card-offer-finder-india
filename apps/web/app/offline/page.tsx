import Link from "next/link";
export default function OfflinePage() {
  return <main className="mx-auto max-w-xl px-6 py-20"><h1 className="text-3xl font-black">You are offline</h1><p className="mt-3 text-slate-600">CardScout cannot confirm current offer validity without a connection. Reconnect before relying on any offer.</p><Link href="/" className="mt-6 inline-block font-semibold text-blue-900 underline">Try again</Link></main>;
}
