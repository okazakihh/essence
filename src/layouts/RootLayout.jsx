import { Outlet } from 'react-router-dom';
import { LanguageProvider } from '../shared/contexts/LanguageContext';
import Navbar from '../components/navigation/Navbar';
import FooterSection from '../components/sections/FooterSection';
import WhatsAppFloat from '../components/ui/WhatsAppFloat';

export default function RootLayout() {
  return (
    <LanguageProvider>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'white' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Outlet />
        </main>
        <FooterSection />
        <WhatsAppFloat />
      </div>
    </LanguageProvider>
  );
}