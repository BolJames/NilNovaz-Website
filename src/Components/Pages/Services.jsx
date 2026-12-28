// ICON IMPORTS
// React Icons provides the icons used for each service card.
import { FaCode, FaLaptopCode, FaGraduationCap, FaGlobe, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
// FRAMER MOTION IMPORTS
// Used for scroll-triggered animations and motion effects.
import { motion } from "framer-motion";
import Carousel from "../Carousel";

// SERVICES DATA
// Each object defines one service card rendered in the Services section.
const services = [
  {
    id: 1,
    title: "Software Development",
    icon: <FaCode size={30} />,
    description:
      "We build modern, scalable and secure software solutions for startups, businesses and organizations.",
      path: "/services/software-development"
  },
  {
    id: 2,
    title: "Tech Products",
    icon: <FaLaptopCode size={30} />,
    description:
      "Providing quality technology products, stationaries and digital solutions for individuals, schools and businesses.",
    path:"/products"
    },
  {
    id: 3,
    title: "Tech Education",
    icon: <FaGraduationCap size={30} />,
    description:
      "Empowering learners with practical technology skills through training, workshops and mentorship.",
    path : "/Education"
    },
  {
    id: 4,
    title: "Global Opportunities",
    icon: <FaGlobe size={30} />,
    description:
      "Helping students and professionals access international education, scholarships and career opportunities.",
    path: "/opportunities/careers"
    },
  {
    id: 5,
    title: "Media and Studios",
    icon: <FaGlobe size={30} />,
    description:
      "Content creation for societal impact and empowering young people with media passions.",

    },
];

// SERVICES COMPONENT
// Renders the Services section with carousel cards.
const Services = () => {
  const navigate = useNavigate();
  // Use scroll progress to create motion values if needed later.
  //const { scrollYProgress } = useScroll();
  //const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  //const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
   
      <motion.section
        id="services"
        className="
          relative
          overflow-hidden
          border
          border-cyan-400/30
          bg-[#010535]/40
          backdrop-blur-xl
          shadow-[0_0_30px_rgba(59,130,246,.4)]
          pt-20
          pb-24
        "
      >
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }} // Animate the section title and description into view when scrolled into viewport.
            viewport={{ once: true }}// Ensure the animation only happens once when the section first enters the viewport.
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-text-card services-intro-card text-center mb-20">
              <p className="text-blue-600 text-2xl font-extrabold uppercase tracking-[0.12em] sm:text-3xl lg:text-4xl">
                Our Services
              </p>
              <h2 className="text-[#ff0000] text-4xl font-extrabold mt-3">
                Innovative Solutions For Everyone
              </h2>
              <p className="text-white/90 mt-5 font-extrabold max-w-3xl mx-auto">
                NilNovaz Technologies delivers innovative digital solutions,
                technology products, education and global opportunities that
                help individuals, businesses and organizations grow.
              </p>
            </div>
          </motion.div>

          <Carousel
            items={services}
            label="Our services"
            renderItem={(service) => (
              <article className="reference-card service-carousel-card flex h-full flex-col">
                <div className="reference-card__header">
                  <div className="reference-card__icon w-16 h-16 rounded-xl bg-red-600 text-cyan-400 flex items-center justify-center mb-6">
                    {service.icon}
                  </div>
                  <h3 className="reference-card__title text-2xl font-extrabold text-green-400 mb-4">
                    {service.title}
                  </h3>
                </div>
                <p className="reference-card__description text-white/90 leading-7 flex-grow">
                  {service.description}
                </p>
                <div className="reference-card__footer">
                  <span className="reference-card__meta">Explore service</span>
                  {service.path && (
                    <button
                      type="button"
                      onClick={() => navigate(service.path)}
                      className="reference-card__cta"
                    >
                      Learn More <FaArrowRight />
                    </button>
                  )}
                </div>
              </article>
            )}
          />
        </div>
      </motion.section>

  );
};

export default Services;
