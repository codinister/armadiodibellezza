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
import Links from './Links';
import ContactNumber from './ContactNumber';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Brand />
      <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'}>
        <Links />
      </nav>
      <div className="header-actions">
        <ContactNumber />
        <Search />
        <Bag />
      </div>
    </header>
  );
};

export default Header;
