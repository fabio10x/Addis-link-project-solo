import React, { useState } from 'react';
import Header from './components/Header';
import RegistrationForm from './components/RegistrationForm';
import BusinessGrid from './components/BusinessGrid';

function App() {
  // refreshKey is used to trigger a re-fetch in BusinessGrid when a new business is registered
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header Section */}
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
        {/* Welcome Section */}
        <div className="mb-10">
          <h2 className="text-sm font-black text-blue-600 uppercase tracking-[0.2em] mb-2">
            The Control Center
          </h2>
          <p className="text-3xl font-bold text-gray-900 tracking-tight">
            Register & Manage Businesses
          </p>
        </div>

        {/* Registration Form - The Input Center */}
        <RegistrationForm onRegisterSuccess={handleRefresh} />

        {/* Directory Section */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
            <h3 className="text-xl font-bold text-gray-800 uppercase tracking-tighter">
              Business Directory
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Real-time Sync
              </span>
              <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <BusinessGrid refreshKey={refreshKey} />
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-10 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row justify-between items-center opacity-50">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
            Addis Link &copy; 2026
          </p>
          <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest mt-4 sm:mt-0">
            Built for Excellence
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
