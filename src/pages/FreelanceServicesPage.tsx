
import { useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import Freelance from '@/components/sections/Freelance';

const FreelanceServicesPage = () => {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t('freelance.title') + ' | Tomasz Gnat';
    window.scrollTo(0, 0);
  }, [t]);

  return (
    <div className="bg-white">
      <Header />
      <div className="pt-20 md:pt-28">
        <Freelance />
      </div>
      <Footer />
    </div>
  );
};

export default FreelanceServicesPage;
