import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaCheck, FaShoppingBag, FaStar } from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import { calculateDiscount, formatLocalizedCurrency } from "../../utils/currencyFormatter";

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const discount = calculateDiscount(product.originalPrice, product.price);
  const isComingSoon = product.comingSoon;
  const inStock = product.available && !isComingSoon;

  const addToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!inStock || isAdding) return;
    setIsAdding(true);
    addItem(product, 1);
    window.setTimeout(() => setIsAdding(false), 1100);
  };

  return (
    <article className="product-card h-full">
      <Link to={`/products/${product.slug}`} className="block h-full overflow-hidden rounded-lg border border-slate-200 bg-[oklch(90.1%_0.058_230.902)] shadow-sm sm:rounded-xl lg:rounded-2xl">
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-slate-100 to-blue-50 p-1.5 sm:p-2 lg:p-3">
          <img src={product.image} alt={product.name} loading="lazy" className="product-card__image h-full w-full object-contain" />
          {discount > 0 && !isComingSoon && <span className="absolute left-1 top-1 rounded-full bg-rose-500 px-1 py-0.5 text-[7px] font-extrabold text-white sm:left-2 sm:top-2 sm:px-1.5 sm:text-[9px] lg:px-2 lg:py-1 lg:text-[10px]">-{discount}%</span>}
          {isComingSoon && <span className="absolute left-1 top-1 rounded-full bg-slate-900 px-1 py-0.5 text-[7px] font-bold text-white sm:left-2 sm:top-2 sm:px-1.5 sm:text-[9px]">Soon</span>}
        </div>
        <div className="product-card__details flex min-h-[138px] flex-col p-2 sm:min-h-[154px] sm:p-3">
          <span className="hidden w-fit rounded-full bg-[oklch(70.5%_0.213_47.604)] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white sm:block lg:text-[10px]">{product.subcategory || product.category}</span>
          <h3 className="line-clamp-2 text-[9px] font-bold leading-3 text-white sm:mt-1 sm:text-[11px] sm:leading-4 lg:mt-2 lg:text-[15px] lg:leading-[20px]">{product.name}</h3>
          {product.rating > 0 && <div className="mt-1 hidden items-center gap-1 text-[10px] sm:flex"><span className="flex gap-0.5 text-amber-400"><FaStar /><span className="font-bold text-white">{product.rating.toFixed(1)}</span></span><span className="hidden text-gray-200 lg:inline">({product.reviews})</span></div>}
          <div className="mt-auto pt-1 sm:pt-2"><div className="flex items-baseline gap-1"><span className="product-card__price text-[10px] font-black text-white sm:text-[13px] lg:text-[18px]">{formatLocalizedCurrency(product.price, product.currency)}</span>{discount > 0 && <span className="hidden text-[9px] text-gray-200 line-through lg:inline">{formatLocalizedCurrency(product.originalPrice, product.currency)}</span>}</div>
            <div className="mt-1 sm:mt-2"><button onClick={addToCart} disabled={!inStock || isAdding} aria-label={`Add ${product.name} to cart`} className={`flex w-full items-center justify-center gap-1 rounded-md px-1 py-1 text-[9px] font-bold transition sm:rounded-lg sm:py-1.5 sm:text-[11px] lg:rounded-xl lg:py-2 lg:text-[13px] ${inStock ? "bg-[oklch(84.1%_0.238_128.85)] text-white hover:bg-blue-700" : "cursor-not-allowed bg-slate-100 text-white"}`}>{isAdding ? <><FaCheck /> <span className="hidden sm:inline">Added</span></> : <><FaShoppingBag /> <span className="hidden sm:inline">{isComingSoon ? "Soon" : inStock ? "Add" : "Sold out"}</span></>}</button></div>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default ProductCard;
