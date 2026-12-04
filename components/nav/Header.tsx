'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  FiChevronDown,
  FiMenu,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiX,
} from 'react-icons/fi';
import Bag from './Bag';
import Search from './Search';
import Brand from './Brand';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Brand />
      <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'}>
        <Link className="active" href="/">
          HOME
        </Link>
        <Link href="#" onClick={() => setMenuOpen(false)}>
          SHOP <FiChevronDown />
        </Link>
      </nav>
      <div className="header-actions">
        <Search />
        <Bag />
      </div>
    </header>
  );
};

export default Header;
