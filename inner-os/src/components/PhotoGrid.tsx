interface Photo {
  src: string
  alt: string
  position?: string
  shape?: string
}

/* One photo shows as a tall portrait; two or more become a tidy grid.
   Each photo sits in its own cell and fills it, so a photo's natural size
   never pushes the grid around (Safari sizes grid rows from bare images). */
export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const shown = photos.slice(0, 6)
  return (
    <div className="pf-photos">
      <div className={`pf-photos-inner${shown.length > 1 ? ' is-grid' : ''}`}>
        {shown.map((p) => (
          <div key={p.src} className={`pf-photo-cell${p.shape ? ` is-${p.shape}` : ''}`}>
            <img src={p.src} alt={p.alt} style={p.position ? { objectPosition: p.position } : undefined} />
          </div>
        ))}
      </div>
    </div>
  )
}
