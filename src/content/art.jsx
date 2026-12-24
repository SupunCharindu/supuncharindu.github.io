import { AlphabetSheet } from '../components/ArtPictures.jsx'
import LetterDrawing from '../motion/LetterDrawing.jsx'

// One entry for each drawing on the Art page. They fill the columns from the top down.
// To add a drawing, put the file in public/art/ and add an entry like this:
// { name: 'Portrait', kind: 'Paper', image: '/art/portrait.jpg', width: 1600, height: 2400,
//   alt: 'What the picture shows', text: 'One sentence about it.' }
// width and height are the real size of the file, in pixels.
// text shows when the drawing is opened large.
// A Picture made in code can take the place of the image. An entry with soon: 'Coming next' does not open.
export const art = [
  { name: 'Letter p', kind: 'Lettering', width: 4, height: 5, paper: 'black', Picture: LetterDrawing,
    text: 'The outline of the p, over the one line it is built on.' },
  { name: 'Supun Display', kind: 'Typeface', width: 3, height: 4, paper: 'white', Picture: AlphabetSheet,
    text: 'My own typeface, from a to z. It grew out of my logo.' },
]
