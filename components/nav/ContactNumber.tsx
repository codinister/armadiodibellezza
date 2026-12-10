'use client';

import useGetQuery from '@/state/query/useGetQuery';
import { CiPhone } from 'react-icons/ci';

const ContactNumber = () => {

  const { isPending, isError, data, error } = useGetQuery(
    'settings',
    'settings',
  );

  if (isError) {
    console.log(error);
    return '';
  }

  if (isPending) {
    return '';
  }

  const result = data?.data

  return (
    <div className="flex gap-2 items-center">
      <CiPhone />
      <h1 className=" font-bold text-black/50">{result?.phone1}</h1>
    </div>
  );
};

export default ContactNumber;
