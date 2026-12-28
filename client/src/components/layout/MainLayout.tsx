import { Header } from '@/components/layout/header';
import Footer from '@/components/layout/footer/Footer';
import React from 'react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-gradient">
      <Header />
      <main className="flex flex-1 flex-col items-center-safe">{children}</main>
      <Footer />
    </div>
  );
}
