type Props = {
  query: string;
  setQuery: (q: string) => void;
  loading: boolean;
  searchDrug: () => void;
};

export function SearchBar({ query, setQuery, loading, searchDrug }: Props) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") searchDrug();
  };

  return (
    <div className="w-full max-w-2xl mb-8">
      <div className="bg-white rounded-xl shadow-md border border-blue-200 p-4 flex gap-4">
        
        {/* Input */}
        <input
          type="text"
          placeholder="Enter medication name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          className="flex-1 border border-blue-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={searchDrug}
          disabled={loading || !query.trim()}
          className="bg-blue-500 text-white cursor-pointer px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>
    </div>
  );
}
