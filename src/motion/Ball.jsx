import { useEffect, useRef } from "react";

// Plays only while it is on screen, like the other pieces.
export default function Ball({ running }) {
  const video = useRef(null);

  useEffect(() => {
    const ball = video.current;
    if (!running) return;

    const watcher = new IntersectionObserver(([entry]) => {
      // play() is refused when the browser blocks it or a pause comes first
      if (entry.isIntersecting) ball.play().catch(() => {});
      else ball.pause();
    });
    watcher.observe(ball);

    return () => {
      watcher.disconnect();
      ball.pause();
    };
  }, [running]);

  return (
    <video
      ref={video}
      src="/art/ball.mp4"
      className="photo-image"
      role="img"
      aria-label="A bouncing ball with a slanted cut through it, changing between red and black"
      muted
      loop
      playsInline
    />
  );
}
