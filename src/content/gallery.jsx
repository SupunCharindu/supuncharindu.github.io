import Alphabet from "../motion/Alphabet.jsx";
import Marquee from "../motion/Marquee.jsx";
import Uncurl from "../motion/Uncurl.jsx";
import Unfold from "../motion/Unfold.jsx";
import Ball from "../motion/Ball.jsx";

// One line for each piece in "Art and motion".
// A motion piece has a Piece. A drawing has an image and an alt text instead:
// { name: 'Name', width: 380, image: '/art/file.jpg', alt: 'What the picture shows' }
export const gallery = [
  { name: "Unfold", width: 380, paper: "white", Piece: Unfold },
  { name: "Alphabet", width: 300, paper: "white", Piece: Alphabet },
  { name: "Uncurl", width: 480, paper: "grey", Piece: Uncurl },
  { name: "Marquee", width: 380, paper: "red", Piece: Marquee },
  { name: "Ball", width: 380, paper: "grey", Piece: Ball },
];
