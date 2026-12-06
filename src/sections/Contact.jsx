
import { useState } from 'react';

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    setSending(true);
    setSubmitted(false);

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/mohammedshameer708@gmail.com',
        {
          method: 'POST',
          body: formData,
          headers: {
            Accept: 'application/json',
          },
        }
      );

      const data = await response.json();

      if (data.success === true || data.success === 'true') {
  setSubmitted(true);
  form.reset();
} else {
  alert(data.message || 'Message could not be sent.');
}
    } catch (error) {
      alert('Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-blue-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">
            Contact Me
          </h2>

          <p className="text-gray-600 mt-3">
            Have a project in mind? Let's work together!
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm">

          {submitted && (
            <p className="text-green-600 mb-5 font-medium">
              Your message has been sent successfully!
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
              className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
            />

            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Contact Message"
            />

            <button
              type="submit"
              disabled={sending}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
            >
              {sending ? 'Sending...' : 'Send Message'}
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
