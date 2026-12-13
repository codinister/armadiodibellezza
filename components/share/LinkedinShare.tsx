'use client';

import { FiLinkedin } from 'react-icons/fi';

const LinkedinShare = ({ url }: { url: string }) => {
  const urlEncode = encodeURIComponent(url);

  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${urlEncode}`;

  return (
    <a
      rel="noreferrer"
      target="_blank"
      href={linkedinUrl}
      title="Share on Linkedin"
    >
      <FiLinkedin />
    </a>
  );
};

export default LinkedinShare;
