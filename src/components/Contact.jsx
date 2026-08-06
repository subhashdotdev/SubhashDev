// import React, { useRef, useState } from "react";
// import { motion } from "framer-motion";
// import { FaPaperPlane } from "react-icons/fa";
// import emailjs from "@emailjs/browser";


// import React, { useRef, useState } from "react";
// import { motion } from "framer-motion";
// import { FaPaperPlane } from "react-icons/fa";
// import emailjs from "@emailjs/browser";

// const Contact = () => {
//   const formRef = useRef(null);
//   const [status, setStatus] = useState('idle');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!formRef.current) return;
//     setStatus('sending');
//     try {
//       await emailjs.sendForm(
//         import.meta.env.VITE_EMAILJS_SERVICE_ID,
//         import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
//         formRef.current,
//         import.meta.env.VITE_EMAILJS_USER_ID
//       );
//       setStatus('sent');
//       formRef.current.reset();
//     } catch (err) {
//       console.error(err);
//       setStatus('error');
//     }
//   };


//   "idle"
//   );

// const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();
//   if (!formRef.current) return;
//   setStatus("sending");

//   try {
//     await emailjs.sendForm(
//       import.meta.env.VITE_EMAILJS_SERVICE_ID,
//       import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
//       formRef.current,
//       import.meta.env.VITE_EMAILJS_USER_ID
//     );
//     setStatus("sent");
//     formRef.current.reset();
//   } catch (err) {
//     console.error(err);
//     setStatus("error");
//   }
// };

// return (
//   <section id="contact" className="relative py-24 bg-black/90 overflow-hidden">
//     <div className="relative z-10 max-w-2xl mx-auto px-6">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
//       >
//         <h2 className="text-2xl font-extrabold text-white mb-6 text-center">
//           Contact Me
//         </h2>

//         <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             name="user_name"
//             placeholder="Your Name"
//             required
//             className="w-full px-4 py-2 bg-black/30 text-white rounded-md focus:outline-none"
//           />
//           <input
//             type="email"
//             name="user_email"
//             placeholder="Your Email"
//             required
//             className="w-full px-4 py-2 bg-black/30 text-white rounded-md focus:outline-none"
//           />
//           <input
//             type="text"
//             name="subject"
//             placeholder="Subject"
//             className="w-full px-4 py-2 bg-black/30 text-white rounded-md focus:outline-none"
//           />
//           <textarea
//             name="message"
//             rows={4}
//             placeholder="Your Message"
//             required
//             className="w-full px-4 py-2 bg-black/30 text-white rounded-md focus:outline-none resize-none"
//           />
//           <button
//             type="submit"
//             disabled={status === "sending"}
//             className={`
//                 inline-flex items-center gap-2 bg-primary text-black font-bold py-2 px-6 rounded-full
//                 hover:bg-primary/80 transition-colors disabled:opacity-50
//               `}
//           >
//             <FaPaperPlane className="text-sm" />
//             {status === "sending" ? "Sending…" : "Send Message"}
//           </button>
//         </form>

//         {status === "sent" && (
//           <p className="mt-4 text-green-400 text-sm">
//             🎉 Your message has been sent! I’ll reply soon.
//           </p>
//         )}
//         {status === "error" && (
//           <p className="mt-4 text-red-400 text-sm">
//             ⚠️ Something went wrong. Please try again later.
//           </p>
//         )}
//       </motion.div>
//     </div>
//   </section>
// );
// };

// export default Contact;


import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FaPaperPlane,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaDownload,
} from "react-icons/fa";

import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef(null);

  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formRef.current) return;

    setStatus("sending");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus("sent");

      formRef.current.reset();

      setTimeout(() => {
        setStatus("idle");
      }, 4000);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 bg-black overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-primary font-bold text-xs tracking-[4px] uppercase block mb-2">
            Contact
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Let's Work Together
          </h2>

          <p className="text-white/50 text-sm max-w-2xl mx-auto mt-4 leading-relaxed">
            Have a project idea, collaboration opportunity,
            or AI solution requirement? Feel free to contact me.
          </p>

          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-8
              backdrop-blur-md
              shadow-2xl
            "
          >
            <h3 className="text-2xl font-bold text-white mb-8">
              Send Message
            </h3>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Name */}
              <input
                type="text"
                name="user_name"
                placeholder="Your Name"
                required
                className="
                  w-full
                  px-5
                  py-4
                  bg-zinc-900/80
                  border
                  border-white/10
                  rounded-xl
                  text-white
                  placeholder:text-white/40
                  focus:outline-none
                  focus:border-primary
                  transition-all
                "
              />

              {/* Email */}
              <input
                type="email"
                name="user_email"
                placeholder="Your Email"
                required
                className="
                  w-full
                  px-5
                  py-4
                  bg-zinc-900/80
                  border
                  border-white/10
                  rounded-xl
                  text-white
                  placeholder:text-white/40
                  focus:outline-none
                  focus:border-primary
                  transition-all
                "
              />

              {/* Subject */}
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                className="
                  w-full
                  px-5
                  py-4
                  bg-zinc-900/80
                  border
                  border-white/10
                  rounded-xl
                  text-white
                  placeholder:text-white/40
                  focus:outline-none
                  focus:border-primary
                  transition-all
                "
              />

              {/* Message */}
              <textarea
                name="message"
                rows="6"
                placeholder="Write your message..."
                required
                className="
                  w-full
                  px-5
                  py-4
                  bg-zinc-900/80
                  border
                  border-white/10
                  rounded-xl
                  text-white
                  placeholder:text-white/40
                  focus:outline-none
                  focus:border-primary
                  transition-all
                  resize-none
                "
              />

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="
                  inline-flex
                  items-center
                  gap-3
                  bg-primary
                  hover:bg-primary/90
                  text-black
                  font-bold
                  py-4
                  px-8
                  rounded-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  disabled:opacity-60
                "
              >
                <FaPaperPlane />

                {status === "sending"
                  ? "Sending..."
                  : "Send Message"}
              </button>

              {/* Success Message */}
              {status === "sent" && (
                <p className="text-green-400 text-sm pt-2">
                  ✅ Message sent successfully! Will get back to you within 24 hours.
                </p>
              )}

              {/* Error Message */}
              {status === "error" && (
                <p className="text-red-400 text-sm pt-2">
                  ❌ Failed to send message.
                </p>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >

            {/* Address */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-primary/30 transition-all">
              <div className="w-16 h-16 mx-auto rounded-full bg-zinc-900 flex items-center justify-center text-primary text-xl mb-5">
                <FaMapMarkerAlt />
              </div>

              <h4 className="text-white font-bold mb-3 uppercase text-sm tracking-wide">
                Address
              </h4>

              <p className="text-white/60 text-sm">
                Indore, India
              </p>
            </div>

            {/* Phone */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-primary/30 transition-all">
              <div className="w-16 h-16 mx-auto rounded-full bg-zinc-900 flex items-center justify-center text-primary text-xl mb-5">
                <FaPhoneAlt />
              </div>

              <h4 className="text-white font-bold mb-3 uppercase text-sm tracking-wide">
                Contact Number
              </h4>

              <a
                href="tel:+918966036443"
                className="text-white/70 text-sm hover:text-primary"
              >
                +91 8966036443
              </a>
            </div>

            {/* Email */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-primary/30 transition-all">
              <div className="w-16 h-16 mx-auto rounded-full bg-zinc-900 flex items-center justify-center text-primary text-xl mb-5">
                <FaEnvelope />
              </div>

              <h4 className="text-white font-bold mb-3 uppercase text-sm tracking-wide">
                Email Address
              </h4>

              <a
                href="mailto:sprajapati160599@gmail.com"
                className="text-white/70 text-sm hover:text-primary break-all"
              >
                sprajapati160599@gmail.com
              </a>
            </div>

            {/* Resume */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-primary/30 transition-all">
              <div className="w-16 h-16 mx-auto rounded-full bg-zinc-900 flex items-center justify-center text-primary text-xl mb-5">
                <FaDownload />
              </div>

              <h4 className="text-white font-bold mb-3 uppercase text-sm tracking-wide">
                Download Resume
              </h4>

              <a
                href="https://drive.google.com/file/d/1svAmsJqxmCzfR2LD9yzZ6-BflFlS6dxS/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary text-sm hover:underline"
              >
                Download Resume
              </a>
            </div>


            {/* More Info */}
            <div
              className="
                sm:col-span-2
                bg-white/5
                border
                border-white/10
                rounded-2xl
                p-8
                hover:border-primary/30
                transition-all
                backdrop-blur-sm
              "
            >
              <div className="flex flex-col sm:flex-row items-start gap-6">



                {/* Content */}
                <div className="flex-1">

                  <h4 className="
                    text-white
                    font-bold
                    text-lg
                    mb-3
                  ">
                    More Information
                  </h4>

                  <p className="
                    text-white/60
                    text-sm
                    leading-relaxed
                    mb-5
                  ">
                    I am Available for freelance, AI consulting, and full-time roles. <br />
                    📩 Typically responds within 24–48 hours.
                  </p>


                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;




