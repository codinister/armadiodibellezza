'use client';

import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import Menu from './Menu';
import { Title } from '@radix-ui/react-dialog';
import { useState } from 'react';
import { useScroll, useMotionValueEvent } from 'motion/react';
import Link from 'next/link';
import Search from './Search';
import Bag from './Bag';
import Brand from './Brand';

const MobileNav = () => {
  const [open, setOpen] = useState(false);
  const [getCount, setCount] = useState(0);

  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setCount(latest);
  });

  return (
    <nav className="fixed top-0 left-0  shadow-lg bg-white z-10 w-full block sm:hidden p-3">
      <div className="flex gap-4 mx-auto">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger>
            <Title></Title>
            <div className="flex-1">
              <Menu />
            </div>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 bg-white">
            <div>
              <ul className="p-6">
                <li className="flex justify-left mb-40">
                  <Brand />
                </li>
                <li className="mb-10">
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/">Shop</Link>
                </li>
              </ul>
            </div>
          </SheetContent>
        </Sheet>

        <div className="flex-8  flex items-center justify-center">
          <Search />
        </div>
        <div className="flex-1 flex items-center justify-end">
          <Bag />
        </div>
      </div>
    </nav>
  );
};

export default MobileNav;
