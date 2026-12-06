'use client';
import { useQuery } from '@tanstack/react-query';
import fetch from './fetch';

const useGetQuery = ({ key, url }: { url: string; key: string }) => {
  const fn = () => fetch({ url });

  return useQuery({
    queryKey: [key],
    queryFn: fn,
  });


};

export default useGetQuery
