'use client';

import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi"
import ProductCard from "./ProductCard"
import { products } from "@/state/data/data"
import { useState } from "react";

const Sectionthree = () => {

    const [slide, setSlide] = useState(0);

      const [cart, setCart] = useState(0);
      const [menuOpen, setMenuOpen] = useState(false);

      const addToBag = () => setCart((count) => count + 1);


  return (

      <section className="section-shell arrivals" id="shop">
        <div className="section-heading">
          <p className="eyebrow">FRESH FINDS, JUST FOR YOU</p>
          <h2>NEW ARRIVALS</h2>
          <span className="heading-rule" />
        </div>
        <div className="product-carousel-controls">
          <button
            aria-label="Previous products"
            onClick={() => setSlide(Math.max(0, slide - 1))}
          >
            <FiChevronLeft />
          </button>
          <button
            aria-label="Next products"
            onClick={() => setSlide(Math.min(1, slide + 1))}
          >
            <FiChevronRight />
          </button>
        </div>
        <div className="product-grid arrivals-grid" data-slide={slide}>
          {products.slice(slide, slide + 3).map((product) => (
            <ProductCard
              key={product.name}
              product={product}
              onAdd={addToBag}
            />
          ))}
        </div>
        <a href="#featured" className="text-link centered-link">
          VIEW ALL NEW ARRIVALS <FiArrowRight />
        </a>
      </section>
  )
}

export default Sectionthree