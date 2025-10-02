import type { Doctor } from '../../data/doctors';

type Props = {
  doctors: Doctor[];
  selectedDoctor: string;
  setSelectedDoctor: (name: string) => void;
};

export function DoctorSelector({ doctors, selectedDoctor, setSelectedDoctor }: Props) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-800 mb-2">Preferred Doctor</label>
      <div className="grid md:grid-cols-2 gap-3">
        {doctors.map(d => (
          <div key={d.name} onClick={() => setSelectedDoctor(d.name)}
            className={`p-3 border rounded cursor-pointer ${selectedDoctor===d.name?'border-blue-500 bg-blue-50':'border-blue-200'}`}>
            <div className="font-semibold text-blue-900 text-sm">{d.name}</div>
            <div className="text-xs text-blue-600">{d.speciality}</div>
            <div className="text-xs text-blue-600">{d.disponibility}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
