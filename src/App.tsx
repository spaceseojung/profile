import Header from './components/common/Header';
import Footer from './components/common/Footer';
import HeroSection from './components/sections/HeroSection';
import CEOIntroduction from './components/sections/CEOIntroduction';
import MajorProjects from './components/sections/MajorProjects';
import CompanyIntroduction from './components/sections/CompanyIntroduction';
import DetailedProcesses from './components/sections/DetailedProcesses';
import ConstructionCategories from './components/sections/ConstructionCategories';
import ContactInformation from './components/sections/ContactInformation';

import './styles/site.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <CompanyIntroduction />
        <MajorProjects />
        <CEOIntroduction />
        <DetailedProcesses />
        <ConstructionCategories />
        <ContactInformation />
      </main>
      <Footer />
    </>
  );
}

export default App;
