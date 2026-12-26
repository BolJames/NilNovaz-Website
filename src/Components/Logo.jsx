import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import LogoImage from "../assets/Logo.jpeg";

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <motion.img
        src={LogoImage}
        alt="NilNovaz Technologies"
        className="h-12 w-20 rounded-2xl shadow-lg shadow-blue-200 sm:h-14 sm:w-25"
      
      />

      <div>
        
      </div>
    </Link>
  );
}

export default Logo;