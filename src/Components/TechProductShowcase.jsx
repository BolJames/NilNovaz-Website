import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaLock, FaStar } from "react-icons/fa";
import Carousel from "./Carousel";
import * as productService from "../services/productService";
import { formatLocalizedCurrency } from "../utils/currencyFormatter";

export default function TechProductShowcase() {
  const navigate = useNavigate();
  const [comingSoonProducts, setComingSoonProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await productService.getComingSoonProducts();
        setComingSoonProducts(products.slice(0, 5));
      } catch (error) {
        console.error("Error loading products:", error);
        setLoadError("Upcoming products are unavailable right now.");
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <section className="future-tech-section relative overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:px-16">
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-cyan-500 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-blue-600 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px]">
        <header className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
          <span className="mb-4 inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200">
            Coming soon
          </span>
          <h2 className="mb-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Future Tech Products
          </h2>
          <p className="mx-auto max-w-2xl text-cyan-100/80">
            Explore upcoming technology solutions designed for the modern professional.
          </p>
        </header>

        {isLoading ? (
          <p className="py-12 text-center text-slate-300" role="status">Loading upcoming products...</p>
        ) : loadError ? (
          <p className="py-12 text-center text-rose-300" role="alert">{loadError}</p>
        ) : comingSoonProducts.length ? (
          <Carousel
            items={comingSoonProducts}
            label="Upcoming technology products"
            renderItem={(product) => (
              <article className="reference-card future-tech-card flex h-full flex-col">
                <div className="future-tech-card__image relative mb-4 flex h-44 items-center justify-center overflow-hidden rounded-2xl">
                  {product.image ? (
                    <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-contain" />
                  ) : (
                    <span className="text-4xl opacity-50" aria-hidden="true">▧</span>
                  )}
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-cyan-100">
                    <FaLock size={10} aria-hidden="true" /> Coming soon
                  </span>
                </div>

                <div className="flex flex-1 flex-col">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cyan-300">{product.category}</p>
                  <h3 className="mb-2 line-clamp-2 text-lg font-bold text-white">{product.name}</h3>
                  <p className="mb-4 line-clamp-2 flex-1 text-sm leading-6 text-slate-300">{product.description}</p>

                  {product.rating > 0 && (
                    <div className="mb-4 flex items-center gap-2 text-xs text-slate-300">
                      <span className="flex gap-1 text-amber-300" aria-label={`${product.rating} out of 5 stars`}>
                        {[...Array(5)].map((_, index) => (
                          <FaStar key={index} className={index < Math.round(product.rating) ? "" : "opacity-30"} />
                        ))}
                      </span>
                      <span>{product.reviews} reviews</span>
                    </div>
                  )}

                  <div className="mt-auto">
                    <p className="mb-1 text-xs text-slate-400">Expected price</p>
                    <p className="text-xl font-bold text-cyan-200">
                      {formatLocalizedCurrency(product.price, product.currency)}
                    </p>
                  </div>
                </div>

                <button type="button" disabled className="mt-5 min-h-11 w-full rounded-xl border border-cyan-300/20 bg-cyan-300/10 font-semibold text-cyan-100/75">
                  Coming soon
                </button>
              </article>
            )}
          />
        ) : (
          <p className="py-12 text-center text-slate-300">No upcoming products to show right now.</p>
        )}

        <div className="mt-12 text-center">
          <p className="mx-auto mb-6 max-w-2xl text-slate-300">
            Interested in learning more about our upcoming technology products? Visit our store to see available stationery and stay tuned for new releases.
          </p>
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-blue-400 px-7 py-3 font-bold text-slate-950 shadow-lg shadow-cyan-950/30"
          >
            Visit Our Store <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
