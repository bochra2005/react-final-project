type Props = {
  urgency: string;
  levels: string[];
  handleChange: (e: any) => void;
};

export function UrgencySelector({ urgency, levels, handleChange }: Props) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-2">Urgency Level</label>
      {levels.map(l => (
        <label key={l} className="flex items-center gap-2 mb-2">
          <input type="radio" name="urgency" value={l} checked={urgency===l} onChange={handleChange}/>
          <span className="capitalize">{l}</span>
        </label>
      ))}
    </div>
  );
}
