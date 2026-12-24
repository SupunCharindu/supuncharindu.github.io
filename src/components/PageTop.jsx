// The coloured top of the Web, Motion and Art pages, with the slanted cut under it.
// tone is the background: 'red', 'grey' or 'black'. children go under the text, such as a button.
export default function PageTop({ title, text, tone, children }) {
  return (
    <section className={`page-top on-${tone}`}>
      <h1 className="display">{title}</h1>
      {children ? (
        <div className="page-top-words">
          <p>{text}</p>
          {children}
        </div>
      ) : (
        <p>{text}</p>
      )}
    </section>
  )
}
