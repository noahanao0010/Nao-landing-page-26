/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { ExplorationsGrid } from './components/ExplorationsGrid';
import { GenerativeLab } from './components/GenerativeLab';
import { MethodologySection } from './components/MethodologySection';
import { PhilosophySection } from './components/PhilosophySection';
import { ExplorationModal } from './components/ExplorationModal';
import { BioStudioModal } from './components/BioStudioModal';
import { CollaborateModal } from './components/CollaborateModal';
import { Footer } from './components/Footer';
import type { ExplorationItem } from './data/naoData';

export default function App() {
  const [selectedExploration, setSelectedExploration] = useState<ExplorationItem | null>(null);
  const [bioStudioOpen, setBioStudioOpen] = useState(false);
  const [collaborateOpen, setCollaborateOpen] = useState(false);

  const anyModalOpen = Boolean(selectedExploration) || bioStudioOpen || collaborateOpen;

  return (
    <div id="top" className="min-h-screen bg-[#F7F6F2] text-[#111110]">
      <TopBar onOpenCollaborate={() => setCollaborateOpen(true)} />

      <main>
        <HeroSection onOpenBioStudio={() => setBioStudioOpen(true)} />
        <ExplorationsGrid onSelectExploration={setSelectedExploration} />
        <GenerativeLab suspended={anyModalOpen} />
        <MethodologySection />
        <PhilosophySection
          onOpenBioStudio={() => setBioStudioOpen(true)}
          onOpenCollaborate={() => setCollaborateOpen(true)}
        />
      </main>

      <Footer onOpenBioStudio={() => setBioStudioOpen(true)} />

      <ExplorationModal
        item={selectedExploration}
        onClose={() => setSelectedExploration(null)}
      />
      <BioStudioModal open={bioStudioOpen} onClose={() => setBioStudioOpen(false)} />
      <CollaborateModal open={collaborateOpen} onClose={() => setCollaborateOpen(false)} />
    </div>
  );
}
