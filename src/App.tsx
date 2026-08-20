import { useCallback, useEffect, useMemo, useState } from 'react'
import { AngelNumberGrid } from './components/AngelNumberGrid'
import { AngelNumberModal } from './components/AngelNumberModal'
import { CampaignIntro } from './components/CampaignIntro'
import { CosrxIntro } from './components/CosrxIntro'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { GuidedMap } from './components/GuidedMap'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { MilestonePyramid } from './components/MilestonePyramid'
import { ProductLineup } from './components/ProductLineup'
import { RewardGate } from './components/RewardGate'
import { RewardModal } from './components/RewardModal'
import { SightingsGallery } from './components/SightingsGallery'
import { SightMoreSignals } from './components/SightMoreSignals'
import { SignalBar } from './components/SignalBar'
import { SocialLeague } from './components/SocialLeague'
import { resolveLandingSignal } from './data/campaign'
import { useHash } from './hooks/useHash'

export default function App() {
  const detectedNumber = useMemo(() => resolveLandingSignal(), [])
  const hash = useHash()
  const isSightings = hash === '#sightings'
  const isGuidedMap = hash === '#guided-map'
  const isMilestone = hash === '#milestone-pyramid'
  const [rewardOpen, setRewardOpen] = useState(false)
  const [selectedNumber, setSelectedNumber] = useState<string | null>(null)
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null)

  const openReward = useCallback(() => setRewardOpen(true), [])
  const closeReward = useCallback(() => setRewardOpen(false), [])

  useEffect(() => {
    if (isSightings || isGuidedMap || isMilestone) window.scrollTo(0, 0)
  }, [isSightings, isGuidedMap, isMilestone])

  return (
    <div className="page" id="top">
      <SignalBar />
      {isSightings ? (
        <main>
          <SightingsGallery />
        </main>
      ) : isGuidedMap ? (
        <main>
          <GuidedMap />
        </main>
      ) : isMilestone ? (
        <main>
          <MilestonePyramid />
        </main>
      ) : (
        <main>
          <Hero number={detectedNumber} onClaim={openReward} />
          <CosrxIntro />
          <CampaignIntro />
          <ProductLineup
            selectedId={selectedProductId}
            onSelect={setSelectedProductId}
          />
          <HowItWorks />
          <RewardGate onClaim={openReward} />
          <SocialLeague />
          <AngelNumberGrid
            activeNumber={detectedNumber}
            onSelect={setSelectedNumber}
          />
          <SightMoreSignals />
          <FinalCTA />
        </main>
      )}
      <Footer />
      <RewardModal
        open={rewardOpen}
        number={detectedNumber}
        onClose={closeReward}
      />
      <AngelNumberModal
        number={selectedNumber}
        onClose={() => setSelectedNumber(null)}
        onGuidedMap={() => {
          setSelectedNumber(null)
          window.location.hash = 'guided-map'
        }}
      />
    </div>
  )
}
