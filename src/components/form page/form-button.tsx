type Props = {
  setShowPopup: (s: string) => void;
};

export function FormButtons({ setShowPopup }: Props) {
  return (
    <div className="flex flex-col sm:flex-row justify-end gap-4 mt-8">
      <button
        type="button"
        className="px-6 py-4 border-2 border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors font-semibold shadow-sm hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 active:scale-[0.98]"
        onClick={() => setShowPopup('cancellation')}
      >
        Cancel
      </button>
      <button
        type="button"
        className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all font-semibold shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:scale-[0.98]"
        onClick={() => setShowPopup('confirmation')}
      >
        Review & Submit
      </button>
    </div>
  );
}
