'use client'

import Link from "next/link"

const Brand = () => {
  return (
       <Link className="brand" href="/" aria-label="Armadio di Bellezza home">
        <span className="brand-mark">◒</span>
        <span className="brand-name">
          ARMADIO<span>DI BELLEZZA</span>
        </span>
      </Link>
  )
}

export default Brand