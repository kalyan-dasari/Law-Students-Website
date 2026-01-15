import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/app/components/Navbar';
import { Footer } from '@/app/components/Footer';
import { HomePage } from '@/app/pages/HomePage';
import { SyllabusPage } from '@/app/pages/SyllabusPage';
import { NotesPage } from '@/app/pages/NotesPage';
import { PYQsPage } from '@/app/pages/PYQsPage';
import { CaseLawsPage } from '@/app/pages/CaseLawsPage';
import { ResourcesPage } from '@/app/pages/ResourcesPage';
import { NoticesPage } from '@/app/pages/NoticesPage';
import { ContactPage } from '@/app/pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/syllabus" element={<SyllabusPage />} />
            <Route path="/notes" element={<NotesPage />} />
            <Route path="/pyqs" element={<PYQsPage />} />
            <Route path="/caselaws" element={<CaseLawsPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/notices" element={<NoticesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
