// Pictures for projects that are not built yet, drawn with HTML and CSS.
// When a project is ready, give it a real image in src/content/projects.jsx instead.

function Sketch({ title, className, children }) {
  return (
    <div className={`sketch ${className}`} aria-hidden="true">
      <p className="sketch-title">{title}</p>
      {children}
    </div>
  )
}

// Each book is [width, height in %, colour]
const books = [
  [3, 78, 'black'], [2, 92, 'red'], [4, 66, 'grey'], [2, 84, 'black'], [3, 72, 'red'],
  [2, 95, 'black'], [3, 60, 'grey'], [2, 88, 'red'], [3, 76, 'black'],
]

export function LibraryPicture() {
  return (
    <Sketch title="Library" className="on-white">
      <div className="sketch-books">
        {books.map(([width, height, colour], i) => (
          <span key={i} className={`on-${colour}`} style={{ flex: width, height: `${height}%` }} />
        ))}
      </div>
    </Sketch>
  )
}

// One line for each week, one letter for each day: b is black, g is grey, r is red
const weeks = ['gbbgrrg', 'bbggbrr', 'rggbbgb', 'grbbgbg', 'bgrgbbr']
const days = { b: 'on-black', g: 'on-grey', r: 'on-red is-cut' }

export function ShiftsPicture() {
  return (
    <Sketch title="Shifts" className="on-white">
      <div className="sketch-days">
        {[...weeks.join('')].map((day, i) => <span key={i} className={days[day]} />)}
      </div>
    </Sketch>
  )
}

const months = [42, 58, 50, 74, 64, 96]

export function BudgetPicture() {
  return (
    <Sketch title="Budget" className="on-red">
      <div className="sketch-months">
        {months.map((height, i) => (
          <span key={i} className={i === months.length - 1 ? 'on-black' : 'on-white'} style={{ height: `${height}%` }} />
        ))}
      </div>
    </Sketch>
  )
}
