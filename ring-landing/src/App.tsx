import { ActProvider } from './components/ActProvider';
import { Layout } from './components/Layout';
import { BestiarySection } from './sections/BestiarySection';
import { ClosingSection } from './sections/ClosingSection';
import { ConflictSection } from './sections/ConflictSection';
import { EndOfWorldSection } from './sections/EndOfWorldSection';
import { FutureSection } from './sections/FutureSection';
import { GameCtaSection } from './sections/GameCtaSection';
import { HeroSection } from './sections/HeroSection';
import { MeetRingSection } from './sections/MeetRingSection';
import { MovementSection } from './sections/MovementSection';
import { PaintedWorldSection } from './sections/PaintedWorldSection';
import { TheRingSection } from './sections/TheRingSection';

export function App() {
  return (
    <ActProvider>
      <Layout>
        <HeroSection />
        <GameCtaSection />
        <EndOfWorldSection />
        <MeetRingSection />
        <ConflictSection />
        <TheRingSection />
        <MovementSection />
        <BestiarySection />
        <PaintedWorldSection />
        <FutureSection />
        <ClosingSection />
      </Layout>
    </ActProvider>
  );
}

export default App;
