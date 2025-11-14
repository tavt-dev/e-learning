import React from 'react';
import { TopBanner, Header, Footer } from './';
import FloatingButtons from './FloatingButtons';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBanner />
      <Header />
      <main className="flex-1 pt-0">
        {children}
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Layout;
