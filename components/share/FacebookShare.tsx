'use client';

import { FiFacebook } from 'react-icons/fi';

const FacebookShare = ({ url }: { url: string }) => {
  const urlEncode = encodeURIComponent(url);
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${urlEncode}`;

  return (
    <a target="_blank" rel="noreferrer" href={facebookUrl} title="Share on Facebook">
      <FiFacebook />
    </a>
  );
};

export default FacebookShare;
