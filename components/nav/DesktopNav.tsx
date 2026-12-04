'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { useScroll, useMotionValueEvent } from 'motion/react';

import Header from './Header';

const DesktopNav = () => {
  const [open, setOpen] = useState(false);
  const [getCount, setCount] = useState(0);

  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setCount(latest);
  });

  return (
    <motion.nav
      layout
      className={`${getCount > 0.05 ? 'fixed top-0 left-0 shadow-lg bg-white/75 z-20' : ''}  w-full hidden sm:block`}
    >
      <Header />
    </motion.nav>
  );
};

export default DesktopNav;
