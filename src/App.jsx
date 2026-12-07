import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectPage from './components/ProjectPage';
import Stages from './components/Stages';
import Certifications from './components/Certifications';
import Veille from './components/Veille';
import Contact from './components/Contact';
import Admin from './components/Admin';
import { Sitemap, Legal, Privacy, NotFound } from './components/LegalPages';
import { allPages, SITE_NAME } from './data/pages';
import { useScrollReveal } from './hooks/useScrollReveal';

// À chaque changement de page : remonte en haut et met à jour le titre de l'onglet
const PageEffects = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
        // La page d'un projet (/projets/3) met elle-même le nom du projet en titre
        if (pathname.startsWith('/projets/')) return;
        const page = allPages.find((p) => p.to === pathname);
        const label = pathname.startsWith('/admin') ? 'Admin' : page ? page.label : 'Page introuvable';
        document.title = `${label} | ${SITE_NAME}`;
    }, [pathname]);

    return null;
};

// L'admin a sa propre mise en page (menu latéral) : pas de navbar ni de pied de page
const Shell = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) {
    return (
      <Routes>
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
    );
  }
  return <PublicSite />;
};

function App() {
  return (
    <BrowserRouter>
      <PageEffects />
      <Shell />
    </BrowserRouter>
  );
}

const PublicSite = () => {
  const { pathname } = useLocation();
  useScrollReveal(pathname); // relancé à chaque changement de page
  return (
      <div className="p-5 md:px-[10%] lg:px-[12%] min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/a-propos" element={<About />} />
            <Route path="/competences" element={<Skills />} />
            <Route path="/projets" element={<Projects />} />
            <Route path="/projets/:id" element={<ProjectPage />} />
            <Route path="/stages" element={<Stages />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/veille" element={<Veille />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/plan-du-site" element={<Sitemap />} />
            <Route path="/mentions-legales" element={<Legal />} />
            <Route path="/confidentialite" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
  );
};

export default App;
