import { useState } from "react";
import { Header } from "../components/medication page/header";
import { SearchBar } from "../components/medication page/search-bar";
import { ErrorMessage } from "../components/medication page/error-message";
import { DrugCard } from "../components/medication page/drug-card";
import { EmptyState } from "../components/medication page/empty-state";
import { Footer } from "../components/medication page/footer";

type DrugInfo = {
  brand_name?: string[];
  generic_name?: string[];
  purpose?: string[];
  warnings?: string[];
  dosage_and_administration?: string[];
};

export function Medicication() {
  const [query, setQuery] = useState("");
  const [drug, setDrug] = useState<DrugInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const searchDrug = async () => {
    if (!query.trim()) return;
    setLoading(true); setError(""); setDrug(null);
    try {
      const res = await fetch(`https://api.fda.gov/drug/label.json?search=openfda.brand_name:"${query}"`);
      if (!res.ok) throw new Error("Network error");
      const data = await res.json();
      if (!data.results?.length) throw new Error("No information found");
      const r = data.results[0];
      setDrug({
        brand_name: r.openfda?.brand_name,
        generic_name: r.openfda?.generic_name,
        purpose: r.purpose,
        warnings: r.warnings,
        dosage_and_administration: r.dosage_and_administration,
      });
    } catch (e: any) { setError(e.message); }
    finally { setLoading(false); }
  };
 
  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center p-6">
      <Header />
      <SearchBar query={query} setQuery={setQuery} loading={loading} searchDrug={searchDrug} />
      {error && <ErrorMessage error={error} />}
      {drug && <DrugCard drug={drug} />}
      {!drug && !loading && !error && <EmptyState setQuery={setQuery} />}
      <Footer />
    </div>
  );
}