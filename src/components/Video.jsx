import { useState } from 'react';
import Thumb from './Thumb';

// Loads YouTube's player only once someone asks for it.
export default function Video({ id, title }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <div className="video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button className="video" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
      <Thumb id={id} alt={`Still from ${title}`} />
      <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z" /></svg></span>
    </button>
  );
}
