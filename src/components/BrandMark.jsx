import './BrandMark.css'

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M5 19.5 20 7l15 12.5V34H5V19.5Z" />
        <path d="M15 34V22h10v12M11 18l9-7.5 9 7.5" />
      </svg>
    </span>
  )
}

export default BrandMark
