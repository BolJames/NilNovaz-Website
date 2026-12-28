import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { setSeoMetadata } from "../utils/seo";

const pageMetadata = {
  "/": {
    title: "NilNovaz Technologies | Digital Solutions, Products & Education",
    description:
      "NilNovaz Technologies delivers software development, technology products, practical tech education, and global opportunities.",
  },
  "/about": {
    title: "About NilNovaz Technologies | Building Africa's Digital Future",
    description:
      "Learn how NilNovaz Technologies empowers people and businesses through software, technology education, digital products, and global opportunities.",
  },
  "/services": {
    title: "Technology Services | NilNovaz Technologies",
    description:
      "Explore software development, technology products, practical tech education, media, and global opportunities from NilNovaz Technologies.",
  },
  "/services/software-development": {
    title: "Software Development Services | NilNovaz Technologies",
    description:
      "Discuss your software project with NilNovaz Technologies and explore digital solutions for your business or organization.",
  },
  "/products": {
    title: "Technology Products & Office Supplies | NilNovaz Technologies",
    description:
      "Browse technology products, stationery, and office supplies selected for individuals, schools, and businesses.",
  },
  "/education": {
    title: "Technology Education & Training | NilNovaz Technologies",
    description:
      "Explore practical programs in web development, artificial intelligence, cloud computing, cybersecurity, and career mentorship.",
  },
  "/contacts": {
    title: "Contact NilNovaz Technologies",
    description:
      "Contact NilNovaz Technologies about software projects, partnerships, technology products, education, and other inquiries.",
  },
  "/blogs": {
    title: "Technology Blog | NilNovaz Technologies",
    description:
      "Read articles and updates about technology, digital solutions, education, and innovation from NilNovaz Technologies.",
  },
  "/technews": {
    title: "Technology News | NilNovaz Technologies",
    description:
      "Explore technology news and updates on digital innovation, products, and opportunities from NilNovaz Technologies.",
  },
  "/opportunities/careers": {
    title: "Careers & Global Opportunities | NilNovaz Technologies",
    description:
      "Explore career, education, and global opportunity information shared by NilNovaz Technologies.",
  },
  "/opportunities/global": {
    title: "Global Opportunities | NilNovaz Technologies",
    description:
      "Explore international education, scholarship, and career opportunities shared by NilNovaz Technologies.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | NilNovaz Technologies",
    description:
      "Read the NilNovaz Technologies privacy policy to understand how information is handled when using this website.",
  },
  "/terms-and-conditions": {
    title: "Terms and Conditions | NilNovaz Technologies",
    description:
      "Review the terms and conditions for using the NilNovaz Technologies website and services.",
  },
  "/cookie-policy": {
    title: "Cookie Policy | NilNovaz Technologies",
    description:
      "Learn how cookies and similar technologies are described in the NilNovaz Technologies cookie policy.",
  },
};

const privateRoutes = [
  "/account",
  "/orders",
  "/admin",
  "/login",
  "/register",
  "/forgot-password",
  "/products/cart",
  "/products/checkout",
];

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";
    const isPrivateRoute = privateRoutes.some(
      (route) => normalizedPath === route || normalizedPath.startsWith(`${route}/`),
    );
    const isProductDetails =
      normalizedPath.startsWith("/products/") &&
      normalizedPath !== "/products/cart" &&
      normalizedPath !== "/products/checkout";
    const metadata =
      pageMetadata[normalizedPath] ||
      (isProductDetails
        ? {
            title: "Product Details | NilNovaz Technologies",
            description:
              "View product information, availability, and related technology and office products from NilNovaz Technologies.",
          }
        : pageMetadata["/"]);
    const robots = isPrivateRoute ? "noindex, nofollow" : "index, follow";

    setSeoMetadata({ ...metadata, robots });
  }, [pathname]);

  return null;
}
