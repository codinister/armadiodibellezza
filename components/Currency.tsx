'use client';

import useGetQuery from "@/state/query/useGetQuery";


const Currency = () => {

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

  const currency = data?.data.currency ?? 'GHS'

  return currency
}

export default Currency