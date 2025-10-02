import { InfoCard } from "./info-card";
import { IoIosWarning } from "react-icons/io";
import { MdOutlineScience } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";
type DrugInfo = {
  brand_name?: string[];
  generic_name?: string[];
  purpose?: string[];
  warnings?: string[];
  dosage_and_administration?: string[];
};

export function DrugCard({ drug }: { drug: DrugInfo }) {
  return (
    <div className="w-full max-w-4xl">
      <div className="bg-blue-500 rounded-xl shadow-md p-6 mb-6 text-white">
        <h2 className="text-2xl font-bold">{drug.brand_name?.[0]}</h2>
        {drug.generic_name && <p className="text-blue-100">Generic: {drug.generic_name.join(", ")}</p>}
      </div>
      <div className="space-y-6">
        {drug.purpose && <InfoCard title="Purpose" content={drug.purpose} color="green" icon={<FaCheckCircle className="text-green-500 w-5 h-5"/>
} />}

        {drug.warnings && <InfoCard title="Warnings" content={drug.warnings} icon={<IoIosWarning className="text-red-500 w-5 h-5" />
} color="red"/>}
        {drug.dosage_and_administration && <InfoCard title="Dosage & Administration" content={drug.dosage_and_administration} color="green" icon={<MdOutlineScience className="text-green-500 w-5 h-5"/>}/>}
      </div>
    </div>
  );
}
