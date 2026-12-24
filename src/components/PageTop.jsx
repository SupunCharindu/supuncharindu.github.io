// The coloured top of the Web, Motion and Art pages, with the slanted cut under it.
// tone is the background: 'red', 'grey' or 'black'
export default function PageTop({ title, text, tone }) {
  return (
    <section className={`page-top on-${tone}`}>
      <h1 className="display">{title}</h1>
      <p>{text}</p>
    </section>
  )
}
