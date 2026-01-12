import React from 'react';
import Header from '../Common/Header';

const MainLayout = ({ children }) => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1 py-4">
        {children}
      </main>
      <footer className="bg-dark text-white py-3 mt-auto">
        <div className="container text-center">
          <small>© 2024 Employee Management Dashboard. All rights reserved.</small>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;