import React from 'react';
import { TEST_CASES } from '../constants';
import { TestCase } from '../types';

interface SidebarProps {
  onSelectCase: (testCase: TestCase) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onSelectCase, isOpen, onClose }) => {
  return (
    <>
      {/* Overlay for mobile */}
      <div 
        className={`fixed inset-0 bg-black/50 z-20 md:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar Panel */}
      <div
        className={`fixed md:static inset-y-0 left-0 z-30 w-80 bg-slate-900 text-slate-300 transform transition-transform duration-300 md:transform-none flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-slate-700 bg-slate-900 sticky top-0 z-10">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            20 Kasus Uji Wajib
          </h2>
          <p className="text-xs text-slate-400 mt-1">Pilih kasus untuk diagnosa cepat</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {TEST_CASES.map((tc) => (
            <button
              key={tc.id}
              onClick={() => {
                onSelectCase(tc);
                if (window.innerWidth < 768) onClose();
              }}
              className="w-full text-left p-3 rounded-lg bg-slate-800 hover:bg-slate-700 hover:text-white transition-all border border-transparent hover:border-blue-500/50 group"
            >
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-950 text-blue-400">
                  {tc.id}
                </span>
                <span className={`text-[10px] uppercase font-bold tracking-wider ${tc.category === 'Mobil' ? 'text-emerald-400' : 'text-orange-400'}`}>
                  {tc.category}
                </span>
              </div>
              <div className="font-semibold text-sm text-slate-200 mb-1 group-hover:text-blue-300">
                {tc.vehicle}
              </div>
              <div className="text-xs text-slate-400 line-clamp-2">
                {tc.description}
              </div>
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-slate-700 bg-slate-900 text-xs text-center text-slate-500">
          Project AxleMid AI &copy; 2025
        </div>
      </div>
    </>
  );
};