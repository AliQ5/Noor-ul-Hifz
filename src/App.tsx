import { lazy, Suspense } from 'react';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeSection } from './components/MarqueeSection';
import { MobileLiteShowcase } from './components/MobileLiteShowcase';
import { DesktopFeatures } from './components/DesktopFeatures';
import { DesktopVisualTour } from './components/DesktopVisualTour';
import { ComparisonSection } from './components/ComparisonSection';
import { WorkflowAndPrivacy } from './components/WorkflowAndPrivacy';
import { DownloadAndSupport } from './components/DownloadAndSupport';

const ReleasesSection = lazy(() => import('./components/ReleasesSection'));

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[#faf8f3] text-[#141b29] dark:bg-[#060913] dark:text-[#f8fafc]">
      <div className="grain" aria-hidden="true" />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <MarqueeSection />
        <MobileLiteShowcase />
        <DesktopFeatures />
        <DesktopVisualTour />
        <ComparisonSection />
        <WorkflowAndPrivacy />
        <Suspense
          fallback={
            <div className="py-20 text-center text-sm font-medium text-stone-500 dark:text-slate-400">
              Loading Release History…
            </div>
          }
        >
          <ReleasesSection />
        </Suspense>
        <DownloadAndSupport />
      </main>
    </div>
  );
}

export default App;
