/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { HomePage } from '@/pages/HomePage';
import { ArticleDetailPage } from '@/pages/ArticleDetailPage';
import { FixturesPage } from '@/pages/FixturesPage';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { Toaster } from 'react-hot-toast';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/fixtures" element={<FixturesPage />} />
            <Route path="/results" element={<div>Results Page (Pending)</div>} />
            <Route path="/:sport" element={<HomePage />} />
            <Route path="/:sport/:slug" element={<ArticleDetailPage />} />
          </Routes>
        </main>
        <footer className="bg-night-black text-muted-grey py-12 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="flex items-center justify-center space-x-1">
              <span className="w-1.5 h-1.5 bg-pearl-red rounded-full" />
              <span className="text-white font-bold tracking-tight">Pearlsport</span>
            </div>
            <p className="text-[11px] uppercase tracking-[0.1em]">© 2025 Pearlsport. Northern Uganda's Game.</p>
          </div>
        </footer>
        <Toaster position="bottom-right" />
      </div>
    </BrowserRouter>
  );
}

