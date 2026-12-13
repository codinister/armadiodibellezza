'use client';

import { FiTwitter } from 'react-icons/fi';

const TwitterShare = ({ url, text }: { text: string; url: string }) => {
  const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;

  return (
    <a href={twitterUrl} rel="noreferrer" target="_blank" title="Share on Twitter">
      <FiTwitter />
    </a>
  );
};

export default TwitterShare;
