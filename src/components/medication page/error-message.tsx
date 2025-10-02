import { VscError } from "react-icons/vsc";
export function ErrorMessage({ error }: { error: string }) {
  return (
    <div className="w-full max-w-2xl mb-6">
      <div className="bg-red-100 border border-red-300 rounded-lg p-4 flex items-center">
       <VscError className="w-5 h-5 text-red-500 mr-3" />
       <span className="text-red-700">{error}</span>
      </div>
    </div>
  );
}
