import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Methodology from './pages/Methodology';
import Team from './pages/Team';
import Projects from './pages/Projects';
import LegislationTracker from './pages/LegislationTracker';
import IncidentsTracker from './pages/IncidentsTracker';
import CaseStudies from './pages/CaseStudies';
import NewsMediaCoverage from './pages/NewsMediaCoverage';
import Analytics from './pages/Analytics';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import './styles/global.css';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="methodology" element={<Methodology />} />
          <Route path="team" element={<Team />} />
          <Route path="projects" element={<Projects />} />
          <Route path="databases/legislation" element={<LegislationTracker />} />
          <Route path="databases/incidents" element={<IncidentsTracker />} />
          <Route path="databases/cases" element={<CaseStudies />} />
          <Route path="databases/media" element={<NewsMediaCoverage />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
