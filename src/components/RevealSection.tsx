import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type RevealSectionProps = {
  id: string
  index: string
  children: ReactNode
  className?: string
  showRail?: boolean
}

export function RevealSection({
  id,
  index,
  children,
  className = '',
  showRail = true,
}: RevealSectionProps) {
  const { ref, visible } = useInView<HTMLElement>()

  return (
    <section
      id={id}
      ref={ref}
      className={`section reveal ${visible ? 'is-visible' : ''} ${showRail ? '' : 'section-no-rail'} ${className}`.trim()}
    >
      {showRail ? (
        <div className="section-rail">
          <span className="section-index">{index}</span>
          <span className="section-rail-line" aria-hidden="true" />
        </div>
      ) : null}
      <div className="section-body">{children}</div>
    </section>
  )
}
