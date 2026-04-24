import { Link, useLocation } from 'react-router-dom';
import { Activity, Search, ChevronRight } from 'lucide-react';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  const loc = useLocation();
  const isPatient = loc.pathname.startsWith('/patient/');

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col" style={{ background: 'var(--bg-primary)' }}>
        <header className="sticky top-0 z-50 border-b border-slate-800 backdrop-blur-xl bg-[#0a0f1e]/80">
          <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center">
                <Activity size={16} className="text-white" />
              </div>
              <span className="font-bold text-white tracking-tight text-lg">MedRecord</span>
              <span className="text-xs text-slate-500 border border-slate-700 rounded px-1.5 py-0.5 font-mono">FHIR R4</span>
            </Link>

            {/* Breadcrumb */}
            {isPatient && (
              <nav className="flex items-center gap-1 text-sm text-slate-400">
                <Link to="/" className="flex items-center gap-1 hover:text-teal-400 transition-colors">
                  <Search size={13} />
                  Recherche
                </Link>
                <ChevronRight size={13} />
                <span className="text-slate-200">Profil patient</span>
              </nav>
            )}
          </div>
        </header>

        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
          {children}
        </main>

        <footer className="border-t border-slate-800 py-4 text-center text-xs text-slate-600">
          MedRecord · Données issues du serveur public <span className="font-mono text-teal-700">hapi.fhir.org</span>
        </footer>
      </div>
    </div>
  );
}

