import React, { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { OverviewConsensusPage } from './pages/OverviewConsensusPage';
import { FinancialsDriversPage } from './pages/FinancialsDriversPage';
import { Ownership13FPage } from './pages/Ownership13FPage';
import { CompsPage } from './pages/CompsPage';
import { RegFDPage } from './pages/RegFDPage';
import { ConferencesPage } from './pages/ConferencesPage';
import { PageId } from './types';

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageId>('overview');

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const titles: Record<PageId, string> = {
      overview: 'JBHT | Overview & EPS Consensus',
      financials: 'JBHT | 4Q Financials & Segment Drivers',
      ownership: 'JBHT | 13F Fast vs. Slow Money',
      comps: 'JBHT | Peer Valuation Comps',
      regfd: 'JBHT | Regulation FD Selective Disclosure',
      conferences: 'JBHT | 2026 Investor Conferences',
    };
    document.title = titles[activePage];
  }, [activePage]);

  return (
    <Layout activePage={activePage} onNavigate={handleNavigate}>
      {activePage === 'overview' && <OverviewConsensusPage onNavigate={handleNavigate} />}
      {activePage === 'financials' && <FinancialsDriversPage />}
      {activePage === 'ownership' && <Ownership13FPage />}
      {activePage === 'comps' && <CompsPage />}
      {activePage === 'regfd' && <RegFDPage onNavigate={handleNavigate} />}
      {activePage === 'conferences' && <ConferencesPage onNavigate={handleNavigate} />}
    </Layout>
  );
};

export default App;
