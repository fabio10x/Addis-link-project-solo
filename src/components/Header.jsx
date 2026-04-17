import React from 'react';

const Header = () => {
  return (
    <header className="w-full bg-white border-b border-gray-100 py-6 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-3xl sm:text-4xl font-black text-blue-700 tracking-tighter uppercase">
          Addis Link
        </h1>
        <div className="hidden sm:flex items-center space-x-2">
          <span className="h-2 w-2 bg-blue-600 rounded-full animate-pulse"></span>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
            Business Directory
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
