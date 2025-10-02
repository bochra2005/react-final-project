import doc1 from "../images/doc1.jpg";
import doc2 from "../images/doc2.png";
import doc3 from "../images/doc3.jpg";
import doc4 from "../images/doc4.png";
import doc5 from "../images/doc5.png";
import doc6 from "../images/doc6.png";
import doc7 from "../images/doc7.jpg";
import doc9 from "../images/doc9.png";
import doc10 from "../images/doc10.png";
import doc11 from "../images/doc11.png";
import doc12 from "../images/doc12.png";
import doc13 from "../images/doc13.jpeg";
import doc14 from "../images/doc14.jpeg";
import doc15 from "../images/doc15.png";
import doc16 from "../images/doc16.png";

export type Doctor = {
  name: string;
  speciality: string;
  img: string;
  disponibility: string;
  phone: string;
  email: string;
};

export const doctors: Doctor[] = [
 {name:"Dr. Sarah Johnson", speciality:"Cardiologist", img:doc1, disponibility:"Mon - Thu (9am - 3pm)", phone:"(555) 123-1001", email:"sarah.johnson@primecare.com"},
  {name:"Dr. Mark Smith", speciality:"Pediatrician", img:doc3, disponibility:"Tue - Fri (10am - 4pm)", phone:"(555) 123-1002", email:"mark.smith@primecare.com"},
  {name:"Dr. Amira Khaled", speciality:"Dermatologist", img:doc2, disponibility:"Mon - Wed (8am - 1pm)", phone:"(555) 123-1003", email:"amira.khaled@primecare.com"},
  {name:"Dr. John Miller", speciality:"Neurologist", img:doc7, disponibility:"Mon - Fri (9am - 2pm)", phone:"(555) 123-1004", email:"john.miller@primecare.com"},
  {name:"Dr. Laura Brown", speciality:"Gynecologist", img:doc6, disponibility:"Tue - Sat (11am - 5pm)", phone:"(555) 123-1005", email:"laura.brown@primecare.com"},
  {name:"Dr. Ahmed Ali", speciality:"Orthopedic", img:doc5, disponibility:"Mon - Fri (9am - 1pm)", phone:"(555) 123-1006", email:"ahmed.ali@primecare.com"},
  {name:"Dr. Emily Davis", speciality:"Psychiatrist", img:doc4, disponibility:"Wed - Sat (12pm - 6pm)", phone:"(555) 123-1007", email:"emily.davis@primecare.com"},
  {name:"Dr. Michael Wilson", speciality:"ENT Specialist", img:doc9, disponibility:"Mon - Thu (10am - 3pm)", phone:"(555) 123-1008", email:"michael.wilson@primecare.com"},
  {name:"Dr. Sophia Lee", speciality:"Ophthalmologist", img:doc15, disponibility:"Mon - Fri (9am - 4pm)", phone:"(555) 123-1009", email:"sophia.lee@primecare.com"},
  {name:"Dr. David Kim", speciality:"Oncologist", img:doc10, disponibility:"Tue - Fri (8am - 2pm)", phone:"(555) 123-1010", email:"david.kim@primecare.com"},
  {name:"Dr. Olivia Garcia", speciality:"Endocrinologist", img:doc12, disponibility:"Mon - Thu (10am - 5pm)", phone:"(555) 123-1011", email:"olivia.garcia@primecare.com"},
  {name:"Dr. Robert Martinez", speciality:"Pulmonologist", img:doc11, disponibility:"Tue - Fri (9am - 3pm)", phone:"(555) 123-1012", email:"robert.martinez@primecare.com"},
  {name:"Dr. Hannah Wong", speciality:"Rheumatologist", img:doc16, disponibility:"Mon - Wed (8am - 12pm)", phone:"(555) 123-1013", email:"hannah.wong@primecare.com"},
  {name:"Dr. James Anderson", speciality:"General Surgeon", img:doc13, disponibility:"Mon - Sat (11am - 6pm)", phone:"(555) 123-1014", email:"james.anderson@primecare.com"},
  {name:"Dr. Chloe Rossi", speciality:"Nutritionist", img:doc14, disponibility:"Tue - Fri (10am - 4pm)", phone:"(555) 123-1015", email:"chloe.rossi@primecare.com"}
];
