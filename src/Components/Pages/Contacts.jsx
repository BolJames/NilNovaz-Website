// ICON IMPORTS
// Icons used throughout the contact page UI.
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaLinkedin,
  FaGithub,
  FaTwitter,
} from "react-icons/fa";

// FRAMER MOTION IMPORTS
// Provides page section entrance animations.
// CONTACT COMPONENT
// Displays company contact details, social links, and a contact form.
function Contact() {
  return (
   
        <div className="relative
    overflow-hidden
    border
    border-cyan-400/30
    bg-[#010535]/40
    backdrop-blur-xl
    shadow-[0_0_30px_rgba(59,130,246,.4)]
    transition-all
    duration-500
    hover:border-[#FBFC13]/70
    hover:shadow-[0_0_50px_rgba(251,252,19,.5)]
    pt-20
    pb-24
    ">
          <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-16">
            {/* Header section for contact page title and intro text. */}
            <section>
              <h1 className="mx-auto mb-4 max-w-3xl text-center text-2xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Contact NilNovaz Technologies
              </h1>
              <p className="mx-auto max-w-4xl text-center text-sm font-medium leading-6 text-yellow-400 sm:text-lg sm:leading-7">
                We'd love to hear from you. Whether you have a project,
                partnership, or inquiry, our team is ready to help.
              </p>
            </section>

            {/* Main contact section containing info cards and form. */}
            <section
              className="mx-auto grid w-full min-w-0 max-w-7xl grid-cols-1 gap-8 px-0 pt-8 pb-12 sm:pt-10 sm:pb-16 lg:grid-cols-2 lg:gap-12 lg:px-6 lg:pt-10 lg:pb-20"
            >
              {/* Contact information block. */}
              <div className="min-w-0">
                <h2 className="mb-6 text-2xl font-extrabold leading-tight text-pink-500 sm:mb-8 sm:text-3xl lg:text-4xl">
                  Get In Touch
                </h2>
                <div className="space-y-6 sm:space-y-8">
                  <div className="flex min-w-0 items-start gap-4 sm:gap-5">
                    <FaMapMarkerAlt className="mt-1 shrink-0 text-xl text-blue-600 sm:text-2xl" />
                    <div className="min-w-0">
                      <h3 className="text-base font-extrabold leading-snug text-green-500 sm:text-lg">
                        Office
                      </h3>
                      <p className="break-words text-sm leading-relaxed text-red-600 sm:text-base">
                        Juba, Custom, South Sudan 
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-start gap-4 sm:gap-5">
                    <FaPhoneAlt className="mt-1 shrink-0 text-xl text-blue-600 sm:text-2xl" />
                    <div className="min-w-0">
                      <h3 className="text-base font-extrabold leading-snug text-green-500 sm:text-lg">
                        Phone
                      </h3>
                      <p className="break-words text-sm leading-relaxed text-red-600 sm:text-base">
                        +211 922 222 222
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-start gap-4 sm:gap-5">
                    <FaEnvelope className="mt-1 shrink-0 text-xl text-blue-600 sm:text-2xl" />
                    <div className="min-w-0">
                      <h3 className="text-base font-extrabold leading-snug text-green-500 sm:text-lg">
                        Email
                      </h3>
                      <p className="break-all text-sm leading-relaxed text-red-600 sm:text-base">
                        nilnovaztech.26.ss@gmail.com
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social links section. */}
                <div className="mt-10 sm:mt-12">
                  <h3 className="mb-4 text-2xl font-extrabold leading-tight text-pink-500 sm:text-3xl">
                    Follow Us
                  </h3>
                  <div className="flex gap-5 text-xl sm:text-2xl">
                    <a
                      href="https://www.facebook.com/share/19FXiiq1TU/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-blue-600 transition"
                    >
                      <FaFacebook className="cursor-pointer" />
                    </a>
                    <FaLinkedin className="hover:text-blue-600 cursor-pointer transition" />
                    <FaGithub className="hover:text-blue-600 cursor-pointer transition" />
                    <FaTwitter className="hover:text-blue-600 cursor-pointer transition" />
                  </div>
                </div>
              </div>

              {/* Contact form block. */}
              <div className="w-full min-w-0 rounded-2xl bg-[#010535]/40 p-5 shadow-lg sm:p-6 lg:p-8">
                <h2 className="mb-6 text-xl font-extrabold leading-tight text-pink-500 sm:mb-8 sm:text-2xl lg:text-3xl">
                  Send Us a Message
                </h2>
               <form
  className="w-full min-w-0 space-y-5 sm:space-y-6"
  action="https://formspree.io/f/xzebdbvl"
  method="POST"
>
  <input
    type="text"
    name="name"
    placeholder="Full Name"
    className="w-full min-w-0 rounded-xl border-2 border-cyan-400/30 px-4 py-3 text-base leading-6 outline-none focus:ring-2 focus:ring-blue-500 sm:px-5"
    required
  />

  <input
    type="email"
    name="email"
    placeholder="Email Address"
    className="w-full min-w-0 rounded-xl border-2 border-cyan-400/30 px-4 py-3 text-base leading-6 outline-none focus:ring-2 focus:ring-blue-500 sm:px-5"
    required
  />

  <input
    type="text"
    name="subject"
    placeholder="Subject"
    className="w-full min-w-0 rounded-xl border-2 border-cyan-400/30 px-4 py-3 text-base leading-6 outline-none focus:ring-2 focus:ring-blue-500 sm:px-5"
    required
  />

  <textarea
    name="message"
    rows="6"
    placeholder="Your Message"
    className="w-full min-w-0 rounded-xl border-2 border-cyan-400/30 px-4 py-3 text-base leading-6 outline-none focus:ring-2 focus:ring-blue-500 sm:px-5"
    required
  />

  <button
    type="submit"
    className="rounded-xl bg-pink-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-pink-700 sm:px-8"
  >
    Send Message
  </button>
</form>
              </div>
            </section>

            {/* Google Maps link section. */}
            <section className="mx-auto grid max-w-7xl place-items-center px-0 pb-16 sm:px-6 sm:pb-20">
              <div className="flex h-auto w-full items-center justify-center rounded-2xl bg-red-100">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=NilNovaz+Technologies+Juba+South+Sudan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-green-600 px-5 py-3 text-center text-sm font-semibold leading-relaxed text-white transition hover:bg-blue-700 sm:px-6 sm:text-base"
                >
                  Get Directions on Google Maps
                </a>
              </div>
            </section>
          </div>
        </div>
     
  );
}

export default Contact;
