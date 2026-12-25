// ICON IMPORTS
// Icons used for the Education page program cards.
import {
  FaLaptopCode,
  FaRobot,
  FaCloud,
  FaShieldAlt,
  FaUsers,
  FaCertificate,
  FaArrowRight,
  FaLanguage,
} from "react-icons/fa";

// PROGRAM DATA
// Defines each education program displayed in the grid.
const programs = [
  {
    id: 1,
    title: "Web Development",
    icon: <FaLaptopCode size={30} />,
    description:
      "Learn HTML, CSS, JavaScript, React, Node.js, databases, and full-stack development.",
  },
  {
    id: 2,
    title: "Artificial Intelligence",
    icon: <FaRobot size={30} />,
    description:
      "Practical AI, machine learning, prompt engineering, and modern AI tools.",
  },
  {
    id: 3,
    title: "Cloud Computing",
    icon: <FaCloud size={30} />,
    description:
      "Cloud fundamentals, deployment, DevOps, and modern cloud platforms.",
  },
  {
    id: 4,
    title: "Cybersecurity",
    icon: <FaShieldAlt size={30} />,
    description:
      "Protect systems and networks through ethical hacking and cybersecurity fundamentals.",
  },
  {
    id: 5,
    title: "Career Mentorship",
    icon: <FaUsers size={30} />,
    description:
      "Portfolio reviews, internship preparation, interview coaching, and career guidance.",
  },
  {
    id: 6,
    title: "Professional Certification",
    icon: <FaCertificate size={30} />,
    description:
      "Prepare for globally recognized technology certifications and industry credentials.",
  },
  {
    id: 7,
    title: "Basic Certification",
    icon: <FaCertificate size={30} />,
    description:
      "Build foundation in the fundamentals of basic computer skills.",
  },

{
    id: 8,
    title: "Bussiness Certification",
    icon: <FaCertificate size={30} />,
    description:
      "Learn the fundamentals of business and entrepreneurship to start your own business.",
  },



  {
    id: 9,
    title: "IT Support Certification",
    icon: <FaCertificate size={30} />,
    description:
      "Learn the fundamentals of IT support and troubleshooting to start your career in IT.",
  },



  {
    id: 10,
    title: "Programming Certification",
    icon: <FaLaptopCode size={30} />,
    description:
      "Build foundation in the fundamentals of programming and software development.",
  },

];

// EDUCATION COMPONENT
// Displays the education programs and learning offerings.
const Education = () => {
  // Setup scroll-based motion values for future use.
  //const { scrollYProgress } = useScroll();
  //const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  //const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section
      id="education"
      className="relative overflow-hidden border border-cyan-400/30 bg-[#010535]/40 px-5 py-16 shadow-[0_0_30px_rgba(59,130,246,.4)] backdrop-blur-xl transition-all duration-500 hover:border-[#FBFC13]/70 hover:shadow-[0_0_50px_rgba(251,252,19,.5)] sm:px-8 sm:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <header className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300 sm:text-base">
            Welcome to NilNovaz Technologies Education Section
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Learn Skills That Shape the Future
          </h2>
          <p className="mx-auto mt-5 max-w-3xl leading-7 text-slate-300">
            NilNovaz Technologies equips students and professionals with practical,
            industry-relevant skills through expert-led training, mentorship, and
            career-focused learning programs. Through our Nil2Academy platform, we
            offer industry-oriented courses that help learners build competitive
            skills and projects that solve real-world problems.
          </p>
        </header>

        <h3 className="mb-8 text-center text-2xl font-extrabold text-white sm:text-3xl">
          Our Courses and Certifications
        </h3>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program) => (
            <article
              key={program.id}
              className="reference-card service-card flex h-full flex-col"
            >
              <div className="reference-card__header">
                <div className="reference-card__icon grid h-16 w-16 shrink-0 place-items-center rounded-2xl">
                  {program.icon}
                </div>
                <h3 className="reference-card__title">{program.title}</h3>
              </div>
              <p className="reference-card__description flex-1">
                {program.description}
              </p>
              <div className="reference-card__footer">
                <span className="reference-card__meta">Learn with NilNovaz</span>
                <span className="reference-card__cta">
                  Explore <FaArrowRight />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            className="rounded-xl bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-blue-600"
            onClick={() => alert("Nil2Academy Launching soon")}
          >
            Getting started
          </button>
        </div>
      </div>
    </section>
  );
};

export default Education;
