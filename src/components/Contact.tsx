import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    if (form.current) {
      emailjs
        .sendForm(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          form.current,
          {
            publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
          },
        )
        .then(
          () => {
            alert("Message sent successfully!");
            setIsSending(false);
            form.current?.reset();
          },
          (error) => {
            console.log("FAILED...", error.text);
            alert(
              "Failed to send message. Please check the console for details, or verify your EmailJS keys.",
            );
            setIsSending(false);
          },
        );
    }
  };
  return (
    <section id="contact" className="space-y-12 pb-20 scroll-mt-32 mt-32">
      <div className="space-y-0">
        <h2 className="text-6xl lg:text-8xl font-bold leading-[0.85] tracking-tighter text-white">
          LET'S WORK
        </h2>
        <h2 className="text-6xl lg:text-8xl font-bold leading-[0.85] tracking-tighter text-[#2A2A2A]">
          TOGETHER
        </h2>
      </div>

      <form ref={form} className="space-y-6 max-w-2xl" onSubmit={sendEmail}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-500">Name</label>
            <input
              name="name"
              required
              type="text"
              placeholder="Your Name"
              className="w-full bg-[#1A1A1A] border-none rounded-xl p-4 text-white placeholder:text-gray-600 focus:ring-1 focus:ring-[#FF4D00] transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-500">Email</label>
            <input
              name="email"
              required
              type="email"
              placeholder="Your@email.com"
              className="w-full bg-[#1A1A1A] border-none rounded-xl p-4 text-white placeholder:text-gray-600 focus:ring-1 focus:ring-[#FF4D00] transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-500">Message</label>
          <textarea
            name="message"
            required
            rows={6}
            placeholder="Message"
            className="w-full bg-[#1A1A1A] border-none rounded-xl p-4 text-white placeholder:text-gray-600 focus:ring-1 focus:ring-[#FF4D00] transition-all resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={isSending}
          className="w-full bg-[#FF4D00] text-white font-bold py-5 rounded-xl hover:bg-[#FF4D00]/90 transition-colors mt-8 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSending ? "Sending..." : "Send Message"}
        </button>
      </form>

      <footer className="pt-20 flex flex-col md:flex-row items-center justify-between text-gray-600 text-sm gap-4">
        <p>Made by Pritesh | Powered by React</p>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          All Systems Normal
        </div>
      </footer>
    </section>
  );
}
