import { BlessingsSection } from '@/components/invitation/blessings-section'
import { CountdownSection } from '@/components/invitation/countdown-section'
import { EventsSection } from '@/components/invitation/events-section'
import { InvitationExperience } from '@/components/invitation/invitation-experience'
import { InvitationSection } from '@/components/invitation/invitation-section'
import { NimantrakSection } from '@/components/invitation/nimantrak-section'
import { RelativesSection } from '@/components/invitation/relatives-section'
import { VenuesSection } from '@/components/invitation/venues-section'

export default function Page() {
  return (
    <div className="min-h-svh bg-dark">
      <InvitationExperience>
        <InvitationSection />
        <CountdownSection />
        <BlessingsSection />
        <RelativesSection />
        <EventsSection />
        <VenuesSection />
        <NimantrakSection />
      </InvitationExperience>
    </div>
  )
}
