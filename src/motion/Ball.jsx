import { useEffect, useRef } from "react";

export default function Ball({ running }) {
  const video = useRef(null);

  useEffect(() => {
    if (running) video.current.play();
    else video.current.pause();
  }, [running]);

  return (
    <video
      ref={video}
      src="/art/ball.mp4"
      className="photo-image"
      muted
      loop
      playsInline
    />
  );
}
