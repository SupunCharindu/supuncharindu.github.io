import { forwardRef } from "react";
import { logoSVG } from "./intro.js";

const html = { __html: logoSVG() };

// The still logo. Set its width in CSS; the height follows.
const Logo = forwardRef(function Logo({ width = 150 }, ref) {
  return <div ref={ref} role="img" aria-label="Supun Fernando" style={{ width, aspectRatio: "2029.5 / 922.9" }} dangerouslySetInnerHTML={html} />;
});
export default Logo;
