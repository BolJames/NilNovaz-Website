import { FaArrowRight, FaCode, FaGlobe, FaGraduationCap, FaLaptopCode } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Carousel from "../Carousel";

const services = [
  {
    id: 1,
    title: "Software Development",
    icon: <FaCode size={30} />,
    description: "We build modern, scalable and secure software solutions for startups, businesses and organizations.",
    path: "/services/software-development",
  },
  {
    id: 2,
    title: "Tech Products",
    icon: <FaLaptopCode size={30} />,
    description: "Providing quality technology products, stationeries and digital solutions for individuals, schools and businesses.",
    path: "/products",
  },
  {
    id: 3,
    title: "Tech Education",
    icon: <FaGraduationCap size={30} />,
    description: "Empowering learners with practical technology skills through training, workshops and mentorship.",
    path: "/education",
  },
  {
    id: 4,
    title: "Global Opportunities",
    icon: <FaGlobe size={30} />,
    description: "Helping students and professionals access international education, scholarships and career opportunities.",
    path: "/opportunities/careers",
  },
  {
    id: 5,
    title: "Media and Studios",
    icon: <FaGlobe size={30} />,
    description: "Content creation for societal impact and empowering young people with media passions.",
  },
];

export default function Services() {
  const navigate = useNavigate();

  return (
    <section id="services" className="services-section relative overflow-hidden border border-cyan-400/20 bg-[#07152b]/80 px-5 py-16 sm:px-8 sm:py-20 lg:px-16">
      <div className="mx-auto max-w-[1600px]">
        <header className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300 sm:text-base">Our Services</p>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Innovative Solutions For Everyone</h2>
          <p className="mx-auto mt-5 max-w-3xl leading-7 text-slate-300">
            NilNovaz Technologies delivers innovative digital solutions, technology products, education and global opportunities that help individuals, businesses and organizations grow.
          </p>
        </header>

        <Carousel
          items={services}
          label="NilNovaz services"
          renderItem={(service) => (
            <article className="reference-card service-card flex h-full flex-col">
              <div className="reference-card__header">
                <div className="reference-card__icon grid h-16 w-16 shrink-0 place-items-center rounded-2xl">
                  {service.icon}
                </div>
                <h3 className="reference-card__title">{service.title}</h3>
              </div>
              <p className="reference-card__description flex-1">{service.description}</p>
              {service.path && (
                <div className="reference-card__footer">
                  <span className="reference-card__meta">Explore service</span>
                  <button type="button" onClick={() => navigate(service.path)} className="reference-card__cta">
                    Learn More <FaArrowRight aria-hidden="true" />
                  </button>
                </div>
              )}
            </article>
          )}
        />
      </div>
    </section>
  );
}
