// ============================================================
// PRODUCT CARD SKELETON COMPONENT
// ============================================================
// Loading skeleton for product cards
// Provides visual feedback while data is being fetched

import React from "react";
import { motion } from "framer-motion";

const ProductCardSkeleton = () => {
  const shimmer = {
    animate: {
      backgroundPosition: ["200% 0", "-200% 0"],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  return (
    <motion.div
      variants={shimmer}
      animate="animate"
      className="
        rounded-[16px]
        overflow-hidden
        border
        border-cyan-400/20
        bg-gradient-to-r
        from-slate-800
        via-slate-700
        to-slate-800
        shadow-lg
        h-full
      "
      style={{
        backgroundSize: "200% 100%",
      }}
    >
      {/* Image Skeleton */}
      <div className="aspect-[4/3] w-full animate-pulse bg-slate-700" />

      {/* Content Skeleton */}
      <div className="space-y-2 p-3">
        {/* Category Badge Skeleton */}
        <div className="h-4 w-16 animate-pulse rounded-full bg-slate-600" />

        {/* Title Skeleton */}
        <div className="space-y-1.5">
          <div className="h-3 animate-pulse rounded bg-slate-600" />
          <div className="h-3 w-2/3 animate-pulse rounded bg-slate-600" />
        </div>

        {/* Rating Skeleton */}
        <div className="h-3 w-24 animate-pulse rounded bg-slate-600" />

        {/* Price Skeleton */}
        <div className="h-4 w-20 animate-pulse rounded bg-slate-600" />

        {/* Stock Skeleton */}
        <div className="h-3 w-16 animate-pulse rounded bg-slate-600" />

        {/* Buttons Skeleton */}
        <div className="flex gap-2 pt-1.5">
          <div className="h-8 flex-1 animate-pulse rounded-lg bg-slate-600" />
          <div className="h-8 w-8 animate-pulse rounded-lg bg-slate-600" />
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCardSkeleton;
