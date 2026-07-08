import { useState } from "react";
import emailjs from "@emailjs/browser";
import Contact from "./Contact"; // adjust path to wherever your Contact.jsx lives

/**
 * ====== SETUP (one-time, ~5 minutes) ======
 * 1. Create a free account at https://www.emailjs.com
 * 2. Add an Email Service (e.g. connect your Gmail) -> copy the "Service ID"
 * 3. Create an Email Template -> copy the "Template ID"
 *    In the template body, use variables that match the ones sent below:
 *      {{from_name}}, {{from_email}}, {{message}}
 *    Set the template's "To email" field to your own address
 *    (glenhonrado282004@gmail.com) so replies land in your inbox.
 * 4. Go to Account > General -> copy your "Public Key"
 * 5. Paste all three values into the constants below.
 * =============================================
 */
const EMAILJS_SERVICE_ID = "service_09z44wz";
const EMAILJS_TEMPLATE_ID = "template_e7dqknm";
const EMAILJS_PUBLIC_KEY = "wkqj8O7W2q3M8h37j";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState("");

  const handleSubmit = async () => {
    setSending(true);
    setSendError("");
    setSubmitted(false);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setSendError("Something went wrong. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Contact
      formData={formData}
      setFormData={setFormData}
      submitted={submitted}
      sending={sending}
      sendError={sendError}
      onSubmit={handleSubmit}
    />
  );
}