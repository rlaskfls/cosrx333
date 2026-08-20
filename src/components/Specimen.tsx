import type { ReactNode } from 'react'

type SpecimenProps = {
  children: ReactNode
  label?: string
  className?: string
}

export function Specimen({ children, label, className = '' }: SpecimenProps) {
  return (
    <div className={`specimen ${className}`.trim()}>
      <span className="crop crop-tl" aria-hidden="true" />
      <span className="crop crop-tr" aria-hidden="true" />
      <span className="crop crop-bl" aria-hidden="true" />
      <span className="crop crop-br" aria-hidden="true" />
      {label ? <span className="specimen-label">{label}</span> : null}
      {children}
    </div>
  )
}
