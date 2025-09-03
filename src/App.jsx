import Header from './components/Header.jsx';
import KVSection from './components/KVSection.jsx';
import IntroSection from './components/IntroSection.jsx';
import CategoryHighlights from './components/CategoryHighlights.jsx';
import UsageExamples from './components/UsageExamples.jsx';
import DownloadCTA from './components/DownloadCTA.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <>
      <Header />
      <KVSection />
      <IntroSection />
      <CategoryHighlights />
      <UsageExamples />
      <DownloadCTA />
      <Footer />
    </>
  );
}

export default App;
