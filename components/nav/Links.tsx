import useGetQuery from '@/state/query/useGetQuery';
import catNormalization from '@/utils/catNormalization';
import Link from 'next/link';
import { FiChevronDown } from 'react-icons/fi';

const Links = () => {
  const { isPending, isError, data, error } = useGetQuery(
    'category',
    'category',
  );

  if (isError) {
    console.log(error);
    return '';
  }

  if (isPending) {
    return '';
  }

  return (
    <ul className="flex sm:flex-row flex-col gap-10">
      <li>
        <Link className="active" href="/">
          HOME
        </Link>
      </li>

      <li className="group relative">
        <Link href="#" className="flex items-center gap-1">
          SHOP
          <FiChevronDown className="transition-transform duration-300 group-hover:rotate-180" />
        </Link>

        <ul
          className="
            absolute left-0 top-full z-50  w-max
            bg-white p-6 text-black/50 shadow-2xl
            invisible opacity-0 translate-y-4
            transition-all duration-300 ease-out
            group-hover:visible group-hover:opacity-100
            group-hover:translate-y-0
            group-focus-within:visible group-focus-within:opacity-100
            group-focus-within:translate-y-0
          "
        >
          {[...data?.data].sort().map((v, k) => (
            <li key={k} className="mb-3">
              <Link href={`/cat/${catNormalization(v)}`}>{v}</Link>
            </li>
          ))}
        </ul>
      </li>
    </ul>
  );
};

export default Links;
