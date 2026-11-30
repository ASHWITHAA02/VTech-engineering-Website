"use client";

import React, { useState, useMemo } from "react";
import { Search, Filter, RefreshCw, AlertCircle } from "lucide-react";
import { Product, PRODUCT_CATEGORIES, ProductCategory } from "@/data/products";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  initialCategory?: ProductCategory;
}

export default function ProductGrid({
  products,
  initialCategory = "All"
}: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      const matchesCategory =
        selectedCategory === "All" ||
        product.family === selectedCategory ||
        product.category.includes(selectedCategory as any);

      // Search query filter
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        product.series.toLowerCase().includes(q) ||
        product.fullName.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.mainApplication.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Search and Filter Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-xl bg-industrial-slate border border-industrial-teal/40">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-industrial-silver/60" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by product series, name or application (e.g. Wedge, Bobbin, Generator)..."
            className="w-full pl-10 pr-4 py-2.5 bg-industrial-dark border border-industrial-teal/60 rounded-lg text-sm text-white placeholder-industrial-silver/40 focus:outline-none focus:border-industrial-cyan transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-industrial-silver hover:text-white"
            >
              CLEAR
            </button>
          )}
        </div>

        {/* Results Count Badge */}
        <div className="text-xs font-mono text-industrial-silver/80 shrink-0 px-3 py-2 rounded bg-industrial-dark/60 border border-industrial-teal/40">
          SHOWING: <span className="text-industrial-cyan font-bold">{filteredProducts.length}</span> OF {products.length} PRODUCTS
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {PRODUCT_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                isSelected
                  ? "bg-industrial-cyan text-industrial-dark shadow-cyan-glow font-bold"
                  : "bg-industrial-teal/30 border border-industrial-teal/50 text-industrial-silver hover:text-white hover:border-industrial-cyan/40"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 rounded-xl border border-industrial-teal/40 bg-industrial-slate space-y-4">
          <AlertCircle className="w-10 h-10 text-industrial-cyan mx-auto" />
          <h3 className="text-lg font-bold text-white">No Matching Products Found</h3>
          <p className="text-sm text-industrial-silver max-w-md mx-auto">
            We couldn&apos;t find any product matching &quot;{searchQuery}&quot; under the &quot;{selectedCategory}&quot; category.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-industrial-teal text-industrial-cyan text-xs font-bold hover:bg-industrial-tealHover transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
