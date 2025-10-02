import { ContactHeader } from "../components/contact page/contact-header";
import { ContactForm } from "../components/contact page/contact-form";
import { ContactCards } from "../components/contact page/contact-cards";
import { SocialMedia } from "../components/contact page/social-media";
import { useState } from "react";
export function ContactPage() {
  const [submitMessage, setSubmitMessage] = useState("");
return (
    <div className="min-h-screen bg-sky-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ContactHeader />
<div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="space-y-6">
            <ContactCards />
            <SocialMedia />
          </div>
          <div className="lg:col-span-2 space-y-6">
            <ContactForm
              submitMessage={submitMessage}
              setSubmitMessage={setSubmitMessage} />
          </div>
        </div>
      </div>
    </div>
  );
}
