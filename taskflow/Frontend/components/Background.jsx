export default function Background() {
  return (
    <div className="background-layer" aria-hidden="true">
      <img src="/assets/imgfundo.png" alt="" className="bg-image" />
      <div className="bg-overlay" />
      <div className="floating-particles">
        {Array.from({ length: 36 }, (_, index) => (
          <i key={index} style={{ left: `${(index * 37) % 100}%`, top: `${(index * 19) % 62}%`, animationDelay: `${(index % 7) * 0.4}s` }} />
        ))}
      </div>
    </div>
  )
}
