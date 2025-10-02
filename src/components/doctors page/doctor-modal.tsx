import type { Doctor } from "../../data/doctors";
type Props = {
  doc: Doctor;
  onClose: () => void;
};
export function DoctorModal({ doc, onClose }: Props) {
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
      <div className="bg-white rounded-xl p-8 max-w-md w-full relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 bg-red-500 text-white w-6 h-6 rounded cursor-pointer hover:bg-red-700">
          ✕
        </button>
        <img src={doc.img} alt={doc.name} className="w-24 h-24 mx-auto rounded-full mb-4" />
        <div className="flex justify-center flex-col items-center"><h2 className="text-2xl font-bold text-blue-900">{doc.name}</h2>
        <p className="text-gray-600">Speciality: {doc.speciality}</p>
        <p className="text-gray-600">Disponibility: {doc.disponibility}</p>
        <p className="text-gray-600">Phone: {doc.phone}</p>
        <p className="text-gray-600">Email: {doc.email}</p>
        <div className="mt-6">
          <a href="/form">
            <button className="px-6 py-3 bg-green-500 text-white rounded-full cursor-pointer hover:bg-green-700">
              Book Appointment
            </button>
          </a>
        </div>
      </div></div>
    </div>
  );}
