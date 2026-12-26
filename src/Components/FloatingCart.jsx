import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaShoppingBag } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const FloatingCart = () => {
  const { itemCount } = useCart();

  if (itemCount === 0) return null;

  return (
    <motion.div
      key={itemCount}
      initial={{ scale: 0.6, y: 12 }}
      animate={{ scale: [0.6, 1.15, 1], y: [12, -4, 0] }}
      transition={{ duration: 0.35, ease: "easeOut" }}
<<<<<<< HEAD
<<<<<<< HEAD
      className="fixed bottom-6 right-6 z-[100]"
=======
      className="fixed bottom-24 right-6 z-[100]"
>>>>>>> origin/master
=======
      className="fixed bottom-24 right-6 z-[100]"
>>>>>>> a5f5d261d5faa06ae00b8a46fc8146d9fe84c32f
    >
      <Link
        to="/products/cart"
        aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500 text-white shadow-[0_8px_28px_rgba(6,182,212,.45)] transition-colors hover:bg-cyan-400"
      >
        <FaShoppingBag size={22} />
        <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-[#071426] bg-rose-500 px-1 text-xs font-bold text-white">
          {itemCount}
        </span>
      </Link>
    </motion.div>
  );
};

export default FloatingCart;
