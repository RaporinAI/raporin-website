import { Fragment } from "react";
import { Coins, FileCheck2, Gift } from "lucide-react";
import { formatTL } from "../../lib/billing/catalog";

/**
 * Paketlerin üstündeki tek, sakin bilgi satırı: kredi tanımı, ücretsiz raporsuz kontrol ve (verilirse) hoş geldin
 * kredisi. Vurgu paketlerde kalır; satırdaki tek renkli vurgu "ücretsiz" kelimesidir, çünkü fiyat kararını etkiler.
 * İki madde bilerek aynı kelimeyi ("analiz") kullanır: kredinin karşılığı analizdir, karşılaştırma bir bakışta okunur.
 * Arama ve yapay zekâ metinlerinde (llms.txt, SSS, asistan) "raporsuz reçete kontrolü" kalır.
 * Ana sayfa (PricingSection) ve fiyat sayfası aynı satırı kullanır. Telefonda maddeler alt alta, ayraçsız durur.
 *
 * @param welcomeCredits 0 ya da boşsa hediye maddesi gösterilmez (fiyat sayfasında hero zaten gösteriyor).
 */
export default function PricingInfoLine({ welcomeCredits = 0, className = "" }) {
  const items = [
    {
      Icon: Coins,
      content: (
        <>
          <strong className="font-semibold text-slate-800">1 kredi</strong> = 1 raporlu reçete analizi
        </>
      ),
    },
    {
      Icon: FileCheck2,
      content: (
        <>
          Raporsuz reçete analizi <strong className="font-semibold text-teal-700">ücretsiz</strong>
        </>
      ),
    },
    welcomeCredits > 0 && {
      Icon: Gift,
      content: (
        <>
          Kayıtta <strong className="font-semibold text-slate-800">{formatTL(welcomeCredits)} kredi hediye</strong>
        </>
      ),
    },
  ].filter(Boolean);

  return (
    <ul className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-gray-600 ${className}`}>
      {items.map(({ Icon, content }, index) => (
        <Fragment key={index}>
          {index > 0 && (
            <li aria-hidden="true" className="hidden text-gray-300 sm:block">
              •
            </li>
          )}
          <li className="flex items-center gap-1.5">
            <Icon size={15} className="shrink-0 text-teal-600" aria-hidden="true" />
            <span>{content}</span>
          </li>
        </Fragment>
      ))}
    </ul>
  );
}
