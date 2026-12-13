import SolutionPage, { buildSolutionMetadata } from "../../components/SolutionPage";
import { solutionPages } from "../../lib/solutionPages";

const page = solutionPages["eczane-rapor-kontrol-programi"];

export const metadata = buildSolutionMetadata(page);

// Fiyat cevabı ve şema güncel katalogdan (SolutionPage); en geç 5 dakikada bir yenilenir.
export const revalidate = 300;

export default function Page() {
  return <SolutionPage page={page} />;
}
