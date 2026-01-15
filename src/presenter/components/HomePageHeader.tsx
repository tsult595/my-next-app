'use client';

import { useState, useRef, useEffect } from 'react';

const HomePageHeader = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <header className="bg-gray-50 w-full h-[100px]">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-4 h-full">
        <h1 className="text-3xl font-bold">Welcome to the User Directory</h1>
        <div className="flex items-center gap-4 w-auto">
          <button className="px-4 py-2 text-base cursor-pointer border border-gray-300 rounded-md bg-white hover:bg-gray-100">
            Login
          </button>
          <button className="px-4 py-2 text-base cursor-pointer border border-gray-300 rounded-md bg-white hover:bg-gray-100">
            Login
          </button>
          <button className="px-4 py-2 text-base cursor-pointer border border-gray-300 rounded-md bg-white hover:bg-gray-100">
            Login
          </button>
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={toggleDropdown}
              className="h-[50px] w-[50px] rounded-full bg-blue-500 text-white border-0 cursor-pointer font-bold hover:bg-blue-600"
            >
              U
            </button>
            {isDropdownOpen && (
              <div className="absolute top-[60px] right-0 bg-white rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.15)] min-w-[200px] z-[1000] overflow-hidden">
                <button 
                  onClick={() => console.log('Profile clicked')}
                  className="w-full px-4 py-3 text-left border-0 bg-white cursor-pointer text-sm text-gray-700 transition-colors hover:bg-gray-100 border-b border-gray-200"
                >
                  Profile
                </button>
                <button 
                  onClick={() => console.log('Settings clicked')}
                  className="w-full px-4 py-3 text-left border-0 bg-white cursor-pointer text-sm text-gray-700 transition-colors hover:bg-gray-100 border-b border-gray-200"
                >
                  Settings
                </button>
                <button 
                  onClick={() => console.log('Logout clicked')}
                  className="w-full px-4 py-3 text-left border-0 bg-white cursor-pointer text-sm text-gray-700 transition-colors hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default HomePageHeader;