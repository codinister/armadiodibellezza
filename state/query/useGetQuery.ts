'use client';
import { useQuery } from '@tanstack/react-query';
import fetch from './fetch';

const useGetQuery = ( key: string, url: string) => {
  const fn = () => fetch({ url });

  return useQuery({
    queryKey: [key],
    queryFn: fn,
  });


};

export default useGetQuery
