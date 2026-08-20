import { howItWorks } from '../data/campaign'
import { RevealSection } from './RevealSection'

export function HowItWorks() {
  return (
    <RevealSection id="join" index="05">
      <p className="kicker">Protocol</p>
      <h2 className="section-title">How to join the league</h2>
      <ol className="flow">
        {howItWorks.map((item) => (
          <li key={item.step} className="flow-step">
            <span className="flow-num">{item.step}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </div>
          </li>
        ))}
      </ol>
      <a className="btn slogan-share" href="#milestone-pyramid">
        View guidelines
        <span aria-hidden="true">→</span>
      </a>
    </RevealSection>
  )
}
