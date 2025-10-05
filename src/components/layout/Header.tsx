import { Satellite, Info, HelpCircle } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: 'home' | 'about') => void;
  currentPage: string;
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <Satellite className="w-8 h-8 text-blue-600" />
            <div className="text-left">
              <h1 className="text-xl font-bold text-gray-900">WeatherProb</h1>
              <p className="text-xs text-gray-600">NASA Earth Observation Analysis</p>
            </div>
          </button>

          <nav className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentPage === 'home'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Analysis
            </button>
            <button
              onClick={() => onNavigate('about')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                currentPage === 'about'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Info className="w-4 h-4" />
              About
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
