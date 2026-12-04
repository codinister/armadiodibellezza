'use client';

import Sectioneight from '@/components/Sectioneight';
import Sectionfive from '@/components/Sectionfive';
import Sectionfour from '@/components/Sectionfour';
import Sectionone from '@/components/Sectionone';
import Sectionseven from '@/components/Sectionseven';
import Sectionsix from '@/components/Sectionsix';
import Sectionthree from '@/components/Sectionthree';
import Sectiontwo from '@/components/Sectiontwo';
import Slideshow from '@/components/Slideshow';

export default function Home() {
  return (
    <>
      <Slideshow />
      <Sectiontwo />
      <Sectionthree />
      <Sectionfour />
      <Sectionfive />
      <Sectionsix />
      <Sectionseven />
      <Sectioneight />
    </>
  );
}
