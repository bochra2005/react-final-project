import { useState } from "react";
import { FaPaperPlane} from "react-icons/fa";
import { ContactInput } from "./contact-input";
import { ContactTextArea } from "./textarea";
import { SubmitButton } from "./submit-button";
import { SuccessMessage } from "./success-message";

type Props ={
  submitMessage: string;
  setSubmitMessage: (msg: string) => void;
}

export function ContactForm({ submitMessage, setSubmitMessage }: Props) {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", phone: ""});
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {setErrors({...errors, [name]: ""});}};

    const validateForm = () => {const newErrors: {[key: string]: string} = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;};
const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage("Thank you for your message! We'll get back to you soon.");
      setFormData({ name: "", email: "", subject: "", message: "", phone: "" });
      setTimeout(() => setSubmitMessage(""), 5000);}, 1500);};

return (
   <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-blue-100">
      <h2 className="text-2xl font-bold text-blue-900 mb-2">Send us a Message</h2>
      <p className="text-blue-600 mb-6">We'd love to hear from you</p>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div><ContactInput label="Full Name" name="name" value={formData.name} onChange={handleChange} />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}</div><div>
            <ContactInput label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}</div></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div>
            <ContactInput label="Subject" name="subject" value={formData.subject} onChange={handleChange} />
            {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}</div>
          <div><ContactInput label="Phone (Optional)" name="phone" value={formData.phone} onChange={handleChange} />
          </div>
        </div>
        <div><ContactTextArea label="Message" name="message" value={formData.message} onChange={handleChange} />
          {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
          </div>
        <SubmitButton isSubmitting={isSubmitting} icon={<FaPaperPlane />} />
        {submitMessage && <SuccessMessage message={submitMessage} />}
        </form>
        </div> 
    );
}