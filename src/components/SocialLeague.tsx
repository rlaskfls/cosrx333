import { CAMPAIGN } from '../data/campaign'
import { RevealSection } from './RevealSection'

const rungs = [
  {
    mark: 'Start',
    line: '11 likes / 11 comments / 11 shares',
  },
  {
    mark: 'Grow',
    line: '111K views / 11K likes',
  },
  {
    mark: 'Viral',
    line: '1.1M views',
  },
]

export function SocialLeague() {
  return (
    <RevealSection id="social" index="07">
      <p className="kicker">Social league</p>
      <h2 className="section-title">Your signal doesn’t end here.</h2>
      <p className="body-copy">
        Share a routine, GRWM, unboxing, or self-care video inspired by your
        number.
      </p>

      <p className="hashtag-main">{CAMPAIGN.hashtags.primary}</p>
      <p className="hashtag-row">
        {CAMPAIGN.hashtags.secondary.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </p>

      <ol className="growth">
        {rungs.map((rung) => (
          <li key={rung.mark}>
            <span className="growth-mark">{rung.mark}</span>
            <p>{rung.line}</p>
          </li>
        ))}
      </ol>
      <a className="btn slogan-share" href="#milestone-pyramid">
        See the Milestone Pyramid
        <span aria-hidden="true">→</span>
      </a>
    </RevealSection>
  )
}
