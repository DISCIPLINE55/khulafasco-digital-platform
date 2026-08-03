import React from 'react';
import TopBar from './TopBar';
import Navbar from './Navbar';
import Footer from './Footer';

interface PublicLayoutProps {
  children: React.ReactNode;
}

const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <TopBar />
      <Navbar />
      <main className="flex-1 min-w-0">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
