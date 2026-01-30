import { useState } from "react";
import axios from "axios";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/contact",
        form
      );
      alert(res.data.message);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
  console.error(err);
  alert("Failed to send message");
}
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
      <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} />
      <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} required />
      <button type="submit">Send</button>
    </form>
  );
};

export default Contact;
