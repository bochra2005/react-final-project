import  { useState } from 'react';
interface PatientRecord {
  id: string;
  name: string;
  age: number;
  gender: string;
  contactNumber: string;
  email: string;
  address: string;
  bloodType: string;
  allergies: string[];
  chronicConditions: string[];
  medications: string[];
  lastVisit?: string;
  nextAppointment?: string;
  insuranceProvider?: string;
  insuranceNumber?: string;
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  visits: {
    id: number;
    date: string;
    reason: string;
    diagnosis: string;
    treatment: string;
    notes: string;
    attachments?: string[];
    followUpRequired?: boolean;
    followUpDate?: string;
    vitalSigns?: {
      bloodPressure: string;
      heartRate: number;
      temperature: number;
      respiratoryRate?: number;
      oxygenSaturation?: number;
    };
    doctorNotes: string;
  }[];
}

const mockPatients: PatientRecord[] = [
  {
    id: "P001",
    name: "John Doe",
    age: 45,
    gender: "Male",
    contactNumber: "(555) 123-4567",
    email: "john.doe@example.com",
    address: "123 Main St, New York, NY 10001",
    bloodType: "O+",
    allergies: ["Penicillin", "Peanuts"],
    chronicConditions: ["Hypertension", "Type 2 Diabetes"],
    medications: ["Lisinopril 10mg", "Metformin 500mg"],
    lastVisit: "2024-04-15",
    nextAppointment: "2024-06-15",
    insuranceProvider: "Blue Cross Blue Shield",
    insuranceNumber: "BCBS12345678",
    emergencyContact: {
      name: "Jane Doe",
      relationship: "Spouse",
      phone: "(555) 987-6543"
    },
    visits: [
      {
        id: 1,
        date: "2024-04-15",
        reason: "Regular checkup",
        diagnosis: "Hypertension, well controlled",
        treatment: "Continue current medications",
        notes: "Blood pressure: 130/85. Patient reports feeling well.",
        followUpRequired: true,
        followUpDate: "2024-06-15",
        vitalSigns: {
          bloodPressure: "130/85",
          heartRate: 72,
          temperature: 98.6,
          respiratoryRate: 16,
          oxygenSaturation: 98
        },
        doctorNotes: "Patient is responding well to current treatment plan. Continue monitoring blood pressure."
      },
      {
        id: 2,
        date: "2024-02-10",
        reason: "Flu symptoms",
        diagnosis: "Seasonal influenza",
        treatment: "Tamiflu 75mg, twice daily for 5 days",
        notes: "Fever, cough, body aches. Advised rest and fluids.",
        vitalSigns: {
          bloodPressure: "125/82",
          heartRate: 88,
          temperature: 101.2,
          respiratoryRate: 18,
          oxygenSaturation: 96
        },
        doctorNotes: "Patient presented with typical influenza symptoms. Follow up if symptoms persist beyond 7 days."
      }
    ]
  },
  {
    id: "P002",
    name: "Jane Smith",
    age: 38,
    gender: "Female",
    contactNumber: "(555) 987-6543",
    email: "jane.smith@example.com",
    address: "456 Park Ave, New York, NY 10022",
    bloodType: "A-",
    allergies: ["Sulfa drugs"],
    chronicConditions: ["Asthma"],
    medications: ["Albuterol inhaler", "Fluticasone 250mcg"],
    visits: [
      {
        id: 1,
        date: "2024-04-20",
        reason: "Asthma follow-up",
        diagnosis: "Mild asthma exacerbation",
        treatment: "Increase Fluticasone to 500mcg, add Prednisone 20mg for 5 days",
        notes: "Patient reports increased wheezing after recent pollen exposure.",
        doctorNotes: "Adjust treatment to control symptoms, monitor closely."
      }
    ]
  }
];

export function PatientRecords() {
  const [searchTerm, setSearchTerm] = useState('');
  const [patients, setPatients] = useState<PatientRecord[]>(mockPatients);
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'visits' | 'medications'>('overview');
  const [showAddNoteForm, setShowAddNoteForm] = useState(false);
  const [newNote, setNewNote] = useState({
    reason: '',
    diagnosis: '',
    treatment: '',
    notes: ''
  });

  const filteredPatients = patients.filter(patient => 
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addVisitNote = () => {
    if (!selectedPatient) return;

    const newVisit = {
      id: selectedPatient.visits.length > 0 
        ? Math.max(...selectedPatient.visits.map(v => v.id)) + 1 
        : 1,
      date: new Date().toISOString().split('T')[0],
      reason: newNote.reason,
      diagnosis: newNote.diagnosis,
      treatment: newNote.treatment,
      notes: newNote.notes,
      doctorNotes: ""
    };

    const updatedPatient = {
      ...selectedPatient,
      visits: [newVisit, ...selectedPatient.visits]
    };

    setPatients(patients.map(p => 
      p.id === selectedPatient.id ? updatedPatient : p
    ));

    setSelectedPatient(updatedPatient);
    setShowAddNoteForm(false);
    setNewNote({
      reason: '',
      diagnosis: '',
      treatment: '',
      notes: ''
    });
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
    
    </div>
  );
};