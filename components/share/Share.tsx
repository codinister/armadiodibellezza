'use client';

import { FiShare2 } from 'react-icons/fi';

const Share = ({ url }: { url: string }) => {
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(url)}`;

  return (
    <a
      rel="noreferrer"
      target="_blank"
      href={whatsappUrl}
      title="Share on whatsapp"
    >
      <FiShare2 />
    </a>
  );
};

export default Share;
