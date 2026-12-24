// One drawing in its own shape, never cropped. width and height keep its place while a picture loads.
// A drawing is an image file, or a Picture made in code.
export default function Sheet({ image, alt, width, height, paper, Picture, soon }) {
  return (
    <div className={paper ? `sheet paper-${paper}` : 'sheet'} style={{ '--ratio': width / height }}>
      {image ? <img src={image} alt={alt} width={width} height={height} loading="lazy" /> : <Picture />}
      {soon && <span className="soon">{soon}</span>}
    </div>
  )
}
