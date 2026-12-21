import { useState } from 'react';

// Not every video has an HD thumbnail, so fall back to the size YouTube always has.
export default function Thumb({ id, alt = '' }) {
  const [size, setSize] = useState('maxresdefault');
  const fallback = () => setSize('hqdefault');
  return (
    <img
      src={`https://i.ytimg.com/vi/${id}/${size}.jpg`}
      alt={alt}
      loading="lazy"
      onError={fallback}
      onLoad={(e) => { if (e.currentTarget.naturalWidth < 200) fallback(); }}
    />
  );
}
