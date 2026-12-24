import MiniSite from '../components/MiniSite.jsx'
import { site } from './site.js'

// One entry for each project on the Web page. The first one is shown large.
// name, text  what the project is called and what it does
// paper       the colour behind the picture: 'red', 'grey' or 'black'
// soon        'Coming next' or 'Planned' while it is not built. Remove it when it is ready.
// Picture     a picture made in code. Other projects have an image and an alt text instead:
//             image: '/web/library.png', alt: 'What the picture shows'
// links       [label, address]
// facts       [name, value]
export const projects = [
  {
    name: 'This portfolio',
    text: 'Designed around one letterform, set in its own typeface, and built in React.',
    paper: 'grey',
    Picture: MiniSite,
    links: [['Read the case study', '/case-study/'], ['See the code', site.code]],
    facts: [['What I did', 'Design, type, code'], ['Built with', 'React, Vite'], ['Year', '2026']],
  },
]
