export function EmptyState({ setQuery }: { setQuery: (val: string) => void }) {
  const meds = ["Ibuprofen", "Metformin", "Lisinopril", "Atorvastatin"];
  return (
    <div className="w-full max-w-2xl text-center py-12">
      <div className="bg-white rounded-xl shadow-md border border-blue-200 p-8">
        <h3 className="text-xl font-bold text-blue-800 mb-2">Search Medications</h3>
        <p className="text-gray-600 mb-4">Enter a name to find purpose, warnings, dosage.</p>
        <div className="flex flex-wrap justify-center gap-2">
          {meds.map((m, i) => (
            <button key={i} onClick={() => setQuery(m)} 
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 border border-blue-200 text-sm">
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
