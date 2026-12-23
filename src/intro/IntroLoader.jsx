import { useLayoutEffect, useRef } from "react";
import { playIntro, shouldPlayIntro } from "./intro.js";

// <IntroLoader logoRef={logoRef} /> where logoRef is the header element that holds the logo.
// Plays once per browser session. Click, scroll or press any key to skip.
export default function IntroLoader({ logoRef, onReveal }) {
  const reveal = useRef(onReveal);
  useLayoutEffect(() => { reveal.current = onReveal; });
  useLayoutEffect(() => {
    if (!shouldPlayIntro()) return reveal.current?.();
    const intro = playIntro({ logo: logoRef.current, onReveal: () => reveal.current?.() });
    return intro.cancel;
  }, [logoRef]);
  return null;
}
