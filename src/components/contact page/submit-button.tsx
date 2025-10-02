import type { ReactNode } from "react";
type Props= {
  isSubmitting: boolean;
  icon: ReactNode;
}
export function SubmitButton({ isSubmitting, icon }: Props) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center"
    >
      {isSubmitting ? (
        <span className="flex items-center">Sending...</span>
      ) : (
        <span className="flex items-center">{icon} <span className="ml-2">Send Message</span></span>
      )}
    </button>
  );
}
