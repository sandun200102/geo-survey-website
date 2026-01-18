import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ArrowLeft, Filter, FolderSearch, FileText, Layers, Compass } from 'lucide-react';

// Mock Data - Updated for Geological/Surveying context
const MOCK_DATA = [
  { id: 1, type: 'Equipment', name: 'Leica TS16 Total Station', desc: 'High-end robotic total station for precision surveying.' },
  { id: 2, type: 'Projects', name: 'Alpine Tunnel Survey', desc: 'Comprehensive geological mapping for the new mountain pass.' },
  { id: 3, type: 'LMS', name: 'Basics of GIS', desc: 'Introductory course to Geographic Information Systems and mapping.' },
  { id: 4, type: 'Equipment', name: 'Garmin Handheld GPS', desc: 'Rugged GPS for field reconnaissance and waymarking.' },
  { id: 5, type: 'Project', name: 'Coastal Erosion Study', desc: 'Monitoring sediment transport along the western coastline.' },
];

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate an API Fetch delay
    setLoading(true);
    const performSearch = () => {
      const filtered = MOCK_DATA.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.desc.toLowerCase().includes(query.toLowerCase()) ||
        item.type.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
      setLoading(false);
    };

    const timer = setTimeout(performSearch, 400); 
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <Link to="/" className="flex items-center text-sm text-emerald-600 font-semibold mb-2 hover:text-emerald-700 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
            </Link>
            <h1 className="text-3xl font-bold text-slate-900">
              Results for "<span className="text-emerald-600">{query}</span>"
            </h1>
            <p className="text-slate-500 mt-1">
                {loading ? 'Searching...' : `${results.length} matches found`}
            </p>
          </div>
          
          <button className="flex items-center justify-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            <Filter className="w-4 h-4" /> Filter Results
          </button>
        </div>

        {/* Results Logic */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
            <p className="mt-4 text-slate-500 font-medium">Scanning geological database...</p>
          </div>
        ) : results.length > 0 ? (
          <div className="grid gap-4">
            {results.map((item) => (
              <div 
                key={item.id} 
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        {item.type === 'Equipment' && <Compass className="w-4 h-4 text-emerald-500" />}
                        {item.type === 'Project' && <Layers className="w-4 h-4 text-blue-500" />}
                        {item.type === 'LMS' && <FileText className="w-4 h-4 text-orange-500" />}
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {item.type}
                        </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity bg-emerald-50 p-2 rounded-lg">
                    <Search className="w-5 h-5 text-emerald-600" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FolderSearch className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">No matching data found</h3>
            <p className="text-slate-500 mt-2 max-w-sm mx-auto">
                We couldn't find any equipment, projects, or courses matching "{query}". 
                Try searching for "GPS" or "Survey".
            </p>
            <Link to="/" className="inline-block mt-8 px-8 py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100">
              Return to Home
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}