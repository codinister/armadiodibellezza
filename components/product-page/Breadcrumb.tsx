import { FiChevronRight } from 'react-icons/fi';

export default function Breadcrumb() {
  return (
    <div className="mb-10 flex items-center justify-center gap-2 text-[12px] text-[#777]">
      <span>Home</span>
      <FiChevronRight size={11} />
      <span>Women</span>
      <FiChevronRight size={11} />
      <span>T-Shirts</span>
    </div>
  );
}
