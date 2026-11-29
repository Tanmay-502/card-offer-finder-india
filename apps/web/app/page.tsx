import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { SignInButton } from "@/components/sign-in-button";

export const dynamic = "force-dynamic";
const platforms = [
  { name: "Amazon", slug: "amazon", detail: "Shopping" },
  { name: "Flipkart", slug: "flipkart", detail: "Shopping" },
  { name: "BookMyShow", slug: "bookmyshow", detail: "Movies & events" },
  { name: "District", slug: "district", detail: "Dining & events" },
];

export default async function HomePage() {
  let user: { email?: string } | null = null;
  let cards: { id: string; name: string; card_type: string; banks: { name: string } | null }[] = [];
  try {
    const supabase = await createClient();
    user = (await supabase.auth.getUser()).data.user;
    const { data } = await supabase.from("card_products").select("id,name,card_type,banks(name)").eq("is_placeholder", false).order("name");
    cards = (data ?? []) as typeof cards;
  } catch { /* Render the public shell before Supabase configuration. */ }

  return <main className="mx-auto min-h-screen max-w-5xl px-4 py-8 sm:px-6">
    <header className="flex items-center justify-between gap-4">
      <Link href="/" className="text-xl font-black tracking-tight text-blue-950">CardScout</Link>
      <SignInButton signedIn={Boolean(user)} email={user?.email ?? null} />
    </header>
    <section className="mt-12 rounded-3xl bg-blue-950 px-6 py-10 text-white sm:px-10">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">Spend smarter</p>
      <h1 className="mt-3 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">Your cards. Their offers. One clear answer.</h1>
      <p className="mt-4 max-w-xl text-blue-100">Compare verified bank-card discounts across shopping and ticketing platforms, with caps and conditions shown upfront.</p>
    </section>
    <section className="mt-10 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">1. Pick the cards you own</h2>
        <p className="mt-2 text-sm text-slate-600">Only bank and card variant are used. Never enter a card number, CVV, expiry or OTP.</p>
        {cards.length === 0 ? <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">The verified card catalogue is being prepared. Placeholder entries are intentionally hidden from users.</div> :
          <form action="/results" className="mt-5 space-y-4">
            <fieldset className="space-y-3"><legend className="mb-2 font-semibold">Available card variants</legend>
              {cards.map((card) => <label key={card.id} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                <input type="checkbox" name="card" value={card.id} className="size-4 accent-blue-900" />
                <span><strong>{card.name}</strong><span className="block text-sm text-slate-500">{card.banks?.name ?? "Bank"} · {card.card_type}</span></span>
              </label>)}
            </fieldset>
            <div><label htmlFor="platform" className="mb-2 block font-semibold">2. Choose a platform</label>
              <select id="platform" name="platform" required className="w-full rounded-xl border border-slate-300 bg-white p-3">
                {platforms.map((p) => <option key={p.slug} value={p.slug}>{p.name} — {p.detail}</option>)}
              </select>
            </div>
            <label htmlFor="amount" className="block font-semibold">Order amount (₹)</label>
            <input id="amount" name="amount" type="number" min="0.01" step="0.01" required placeholder="e.g. 2500" className="w-full rounded-xl border border-slate-300 p-3" />
            <label htmlFor="tickets" className="block font-semibold">Ticket count (for bookings)</label>
            <input id="tickets" name="tickets" type="number" min="0" step="1" defaultValue="0" className="w-full rounded-xl border border-slate-300 p-3" />
            <button className="w-full rounded-xl bg-blue-950 px-5 py-3 font-semibold text-white">Find offers</button>
          </form>}
      </div>
      <aside className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6"><h2 className="text-lg font-bold">Supported platforms</h2>
          <ul className="mt-4 space-y-3">{platforms.map((p) => <li key={p.slug} className="flex items-center justify-between"><span className="font-medium">{p.name}</span><span className="text-xs text-slate-500">{p.detail}</span></li>)}</ul>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-6 text-sm text-emerald-950"><strong>Verified, not guessed.</strong><p className="mt-2">Every offer shown must include its source and last verification date. Always confirm eligibility at checkout.</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6"><h2 className="font-bold">How it works</h2><ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-slate-600"><li>Select a card variant.</li><li>Choose a shopping or ticketing platform.</li><li>Compare capped savings and conditions.</li><li>Open the source before checkout.</li></ol></div>
      </aside>
    </section>
    <footer className="mt-12 border-t border-slate-200 py-6 text-xs text-slate-500">CardScout is an informational tool, not an issuer or guarantee of eligibility. Verify all terms with the source.</footer>
  </main>;
}
