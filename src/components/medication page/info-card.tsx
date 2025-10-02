type Props = { title: string; content: string[]; color?: string; icon?: React.ReactNode };

export function InfoCard({ title, content, color="blue", icon }: Props) {
  return (
    <div className={`bg-white rounded-xl shadow-md  p-6`}>
      <div className="flex items-center mb-4">
        <div className={`w-10 h-10 bg-${color}-100 rounded-lg flex items-center justify-center mr-3`}>
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      </div>
      <p className="text-gray-700">{content.join(" ")}</p>
    </div>
  );
}
