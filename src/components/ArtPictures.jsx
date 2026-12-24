// The alphabet of Supun Display, as text
export function AlphabetSheet() {
  return (
    <p className="alphabet-sheet" role="img" aria-label="The letters a to z in Supun Display">
      {['abcde', 'fghij', 'klmn', 'opqrs', 'tuvw', 'xyz'].map((row) => <span key={row}>{row}</span>)}
    </p>
  )
}
