import { useState } from "react";
import { doctors ,type Doctor } from "../../data/doctors";
import { SearchBar } from "../doctors page/research-bar";
import { DoctorCard } from "../doctors page/doctor-card";
import { DoctorModal } from "../doctors page/doctor-modal";

export function DoctoFinder() {
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selected, setSelected] = useState<Doctor | null>(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const [specialtyFilter, setSpecialtyFilter] = useState<string | null>(null);
  const toggleFavorite = (index: number) =>
    setFavorites((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]);
  const specialties = [...new Set(doctors.map(doc => doc.speciality))];
  const filteredDoctors = doctors.filter(
    (doc) => (
      (search === "" || 
        doc.name.toLowerCase().includes(search.toLowerCase()) ||
        doc.speciality.toLowerCase().includes(search.toLowerCase())) &&
      (specialtyFilter === null || doc.speciality === specialtyFilter)) );
  const displayDoctors = showFavorites
    ? favorites.map((i) => doctors[i]).filter(doc => 
        specialtyFilter === null || doc.speciality === specialtyFilter)
    : filteredDoctors;
 
    return (
    <div className="min-h-screen flex flex-col bg-gray-50">
   <div className="max-w-7xl mx-auto px-6 py-8">
         <SearchBar search={search} setSearch={setSearch} showFavorites={showFavorites} toggleFavorites={() => setShowFavorites(!showFavorites)}/>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
          <button onClick={() => setSpecialtyFilter(null)} 
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          specialtyFilter === null  ? 'bg-blue-600 text-white'  : 'bg-gray-200 text-gray-700 hover:bg-gray-300' }`} > All Specialties</button>
            {specialties.map(specialty => (
              <button key={specialty} onClick={() => setSpecialtyFilter(specialty)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${ specialtyFilter === specialty    ? 'bg-blue-600 text-white':'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>{specialty} </button>
              ))}
              </div> 
              </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {displayDoctors.length > 0 ? (displayDoctors.map((doc, index) => (
              <DoctorCard 
                key={index} 
                doc={doc} 
                isFav={favorites.includes(doctors.indexOf(doc))} 
                onReadMore={() => setSelected(doc)} 
                onToggleFav={() => toggleFavorite(doctors.indexOf(doc))} 
              /> 
            ))) : (
            <div className="col-span-full py-12 text-center">
              <p className="text-xl text-gray-600">{showFavorites ? "No favorite doctors yet. Add some doctors to your favorites!" : "No doctors match your search criteria. Try adjusting your filters."}</p></div>)}</div></div>
{selected && (<DoctorModal doc={selected} onClose={() => setSelected(null)} />
 )}
 </div>
 );}