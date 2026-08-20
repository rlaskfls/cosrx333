import { CAMPAIGN } from '../data/campaign'
import { RevealSection } from './RevealSection'

const rewards = [
  {
    title: 'Premium reward',
    example:
      'COSRX influencer trip, sponsorship brand collaboration, Grand PR package',
    stats: [{ icon: 'eye' as const, value: '1.1M' }],
  },
  {
    title: 'Mid reward',
    example:
      'Specialized angel number PR package, campus ambassador candidate',
    stats: [
      { icon: 'eye' as const, value: '111K' },
      { icon: 'heart' as const, value: '11K' },
    ],
  },
  {
    title: 'Small reward',
    example: 'Discount coupon',
    stats: [
      { icon: 'heart' as const, value: '111' },
      { icon: 'comment' as const, value: '11' },
      { icon: 'share' as const, value: '11' },
    ],
  },
]

const guidelines = [
  'Show the full product, with the label clearly visible.',
  'Show the product being applied or used.',
  'Keep the product in focus, well lit, and unobstructed environment.',
  'Avoid heavy filters or edits that change how the product looks.',
  'Share original footage you created. Do not reuse ads, stock clips, or someone else’s content.',
]

function CheckMark() {
  return (
    <svg className="milestone-check" viewBox="0 0 16 16" aria-hidden="true">
      <rect
        x="1.25"
        y="1.25"
        width="13.5"
        height="13.5"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M4.2 8.1l2.5 2.5 5.1-5.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function StatIcon({ name }: { name: 'eye' | 'heart' | 'comment' | 'share' }) {
  if (name === 'heart') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="currentColor"
        />
      </svg>
    )
  }

  if (name === 'comment') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    )
  }

  if (name === 'share') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 11l16-7-7 16-2.2-6.8L4 11z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

export function MilestonePyramid() {
  return (
    <RevealSection id="milestone-pyramid" index="01" showRail={false}>
      <p className="kicker">Social league</p>
      <h2 className="section-title">Milestone Pyramid</h2>
      <p className="body-copy">
        Your signal doesn’t end here. Share a routine, GRWM, unboxing, or
        self-care video inspired by your number with{' '}
        <strong className="sightings-hashtag">{CAMPAIGN.hashtags.primary}</strong>.
        <br />
        <br />
        Climb from entry to viral, and unlock a bigger reward as the community
        grows with you.
      </p>
      <a
        className="btn sightings-back"
        href="https://forms.gle/i4Uy1CAKAZrJNgat6"
        target="_blank"
        rel="noreferrer noopener"
      >
        Submit your content
        <span aria-hidden="true">→</span>
      </a>

      <div className="milestone-layout">
        <div
          className="pyramid"
          role="img"
          aria-label="Milestone pyramid with entry, growth, and viral tiers"
        >
          <svg viewBox="0 0 260 232" aria-hidden="true">
            <polygon
              className="pyramid-fill is-entry"
              points="8,222 252,222 212.5,154 47.5,154"
            />
            <polygon
              className="pyramid-fill is-growth"
              points="47.5,154 212.5,154 174.2,88 85.8,88"
            />
            <polygon
              className="pyramid-fill is-viral"
              points="85.8,88 174.2,88 130,12"
            />
            <polygon
              className="pyramid-stroke"
              points="130,12 252,222 8,222"
            />
            <line className="pyramid-stroke" x1="85.8" y1="88" x2="174.2" y2="88" />
            <line className="pyramid-stroke" x1="47.5" y1="154" x2="212.5" y2="154" />
            <text
              className="pyramid-heading"
              x="130"
              y="54"
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              Viral
            </text>
            <text
              className="pyramid-sub"
              x="130"
              y="66"
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              <tspan x="130" dy="0">
                Content
              </tspan>
              <tspan x="130" dy="10">
                amplification
              </tspan>
            </text>
            <g transform="translate(130 121)">
              <text className="pyramid-heading" y="-12" textAnchor="middle" dominantBaseline="central">
                Growth
              </text>
              <text className="pyramid-sub" y="2" textAnchor="middle" dominantBaseline="central">
                Community
              </text>
              <text className="pyramid-sub" y="13" textAnchor="middle" dominantBaseline="central">
                engagement
              </text>
            </g>
            <g transform="translate(130 188)">
              <text className="pyramid-heading" y="-7" textAnchor="middle" dominantBaseline="central">
                Entry
              </text>
              <text className="pyramid-sub" y="9" textAnchor="middle" dominantBaseline="central">
                Start your journey
              </text>
            </g>
          </svg>
        </div>

        <ol className="milestone-rewards">
          {rewards.map((reward) => (
            <li key={reward.title} className="milestone-reward">
              <h3>{reward.title}</h3>
              <p>{reward.example}</p>
              <p className="milestone-goal">Goal reaches:</p>
              <ul className="milestone-stats">
                {reward.stats.map((stat) => (
                  <li key={`${reward.title}-${stat.icon}-${stat.value}`}>
                    <StatIcon name={stat.icon} />
                    <span>{stat.value}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div className="milestone-guidelines">
        <h3>Guidelines</h3>
        <ul className="milestone-checklist">
          {guidelines.map((item) => (
            <li key={item}>
              <CheckMark />
              <span>{item}</span>
            </li>
          ))}
          <li>
            <CheckMark />
            <span>
              Tag your post with{' '}
              <strong className="sightings-hashtag">
                {CAMPAIGN.hashtags.primary}
              </strong>
              .
            </span>
          </li>
          <li>
            <CheckMark />
            <span>
              We welcome honest feedback. This league is only for people who
              enjoy using COSRX and have had a positive experience with the
              products.
            </span>
          </li>
        </ul>
      </div>
      <a className="btn sightings-back" href="#top">
        Back to campaign
        <span aria-hidden="true">→</span>
      </a>
    </RevealSection>
  )
}
