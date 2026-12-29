import { Check, Lock, ShieldCheck } from "lucide-react";

// "Bilgisayarınızda kalır / Analize gider" paneli. Ana sayfadaki PrivacySection ile /veri-guvenligi ortak kullanır.
// stays ve sent: { title, subtitle, items: [{ title, body? }] }; footer panelin altındaki güvence satırıdır.

function Column({ title, subtitle, items, Icon, dark }) {
  return (
    <div className={dark ? "bg-[#0A5653] bg-[radial-gradient(120%_90%_at_0%_0%,#0F7F79_0%,transparent_65%)] px-6 py-8 text-white sm:px-10 sm:py-10" : "bg-white px-6 py-8 sm:px-10 sm:py-10"}>
      <h3 className={`text-xl font-semibold tracking-tight sm:text-[22px] ${dark ? "" : "text-gray-900"}`}>{title}</h3>
      <p className={`mt-1 text-sm ${dark ? "text-teal-100" : "text-gray-500"}`}>{subtitle}</p>
      <ul className={`mt-6 divide-y border-t ${dark ? "divide-white/10 border-white/10" : "divide-slate-100 border-slate-100"}`}>
        {items.map((item) => (
          <li key={item.title} className={`flex gap-3.5 py-4 ${item.body ? "items-start" : "items-center"}`}>
            <Icon size={17} strokeWidth={1.75} className={`flex-none ${item.body ? "mt-1" : ""} ${dark ? "text-teal-200" : "text-teal-600"}`} aria-hidden="true" />
            <div>
              <p className={`font-medium ${dark ? "" : "text-gray-800"}`}>{item.title}</p>
              {item.body && <p className={`mt-0.5 text-sm leading-relaxed ${dark ? "text-teal-50/85" : "text-gray-600"}`}>{item.body}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DataFlowPanel({ stays, sent, footer }) {
  return (
    <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_70px_-35px_rgba(10,86,83,0.45)] ring-1 ring-slate-900/[0.07]">
      <div className="relative grid md:grid-cols-2">
        <Column {...stays} Icon={Lock} dark />
        <Column {...sent} Icon={Check} />
        {/* İki yarının birleştiği yerdeki kalkan: kimlik bilgisi bu sınırı geçmez. Telefonda sütunlar alt alta, gizlenir. */}
        <span className="absolute left-1/2 top-1/2 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0F918B] shadow-lg shadow-teal-900/15 ring-1 ring-slate-900/[0.06] md:flex" aria-hidden="true">
          <ShieldCheck size={22} strokeWidth={1.75} />
        </span>
      </div>
      {footer && <div className="border-t border-slate-100 bg-slate-50/60 px-6 py-5 sm:px-10">{footer}</div>}
    </div>
  );
}
