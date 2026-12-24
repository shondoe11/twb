'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import TwbIcon from './TwbIcon';
import { ToiletLocation } from '@/lib/data/shared/types';
import { fetchLocations, filterLocations } from '@/lib/data/client';
import { trackEvent } from '@/lib/analytics';
import FilterBar from './FilterBar';
import ListView from './ListView';
import ThemeToggle from './ThemeToggle';
import FeedbackLink from './FeedbackLink';

interface FilterOptions {
  region: string;
  type: string;
  amenities: {
    wheelchairAccess: boolean;
    babyChanging: boolean;
    unisex: boolean;
  };
}

//& dynamically import map components prevent SSR issues
const Map = dynamic(() => import('./Map'), {
  ssr: false,
  loading: () => (
    <div className="h-[50vh] md:h-[70vh] w-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
      <p>Loading map...</p>
    </div>
  ),
});

//& entire map ui - rendered by / (no pin) & by /pin/[id] (initialPinId = shared pin to open on load)
export default function HomeClient({ initialPinId }: { initialPinId?: string }) {
  const [allLocations, setAllLocations] = useState<ToiletLocation[]>([]);
  const [filteredLocations, setFilteredLocations] = useState<ToiletLocation[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<ToiletLocation | null>(null);
  //~ counts picks - re-picking location that is alr selected doesn't change selectedLocation, so map had nothing to react to (closed popup stayed closed)
  const [selectionSeq, setSelectionSeq] = useState(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  //~ shared link pointed at pin that no longer exists (venue renamed / removed upstream changes its id)
  const [pinMissing, setPinMissing] = useState<boolean>(false);
  
  //& load data using data svc
  useEffect(() => {
    async function loadData() {
      try {
        //~ fetch toilet locations using client data svc
        const toiletLocations = await fetchLocations();
        //~ shared link: preselect pin in same batch as data so map mounts alr centred on it w popup open
        const sharedPin = initialPinId ? toiletLocations.find(loc => loc.id === initialPinId) : undefined;
        if (sharedPin) {
          setSelectedLocation(sharedPin);
          trackEvent('pin_opened', { source: 'link', name: sharedPin.name, region: sharedPin.region ?? 'Unknown', type: sharedPin.type ?? 'Other' });
        } else if (initialPinId && toiletLocations.length > 0) {
          setPinMissing(true);
        }
        
        setAllLocations(toiletLocations);
        setFilteredLocations(toiletLocations);
        setIsLoading(false);
      } catch (error) {
        console.error('Error loading data:', error);
        //~ stale mock-data fallback removed - show an empty state instead of fake toilets
        setAllLocations([]);
        setFilteredLocations([]);
        setIsLoading(false);
      }
    }
    
    loadData();
  }, [initialPinId]);
  
  //& handler fr location selection
  const handleLocationSelect = (location: ToiletLocation) => {
    setSelectedLocation(location);
    setSelectionSeq(seq => seq + 1);
    //~ add functionality to center map on this location
  };
  
  //& handle filter changes
  const handleFilterChange = (filters: FilterOptions) => {
    //~ use util func frm data svc
    const filtered = filterLocations(allLocations, {
      //~ filterbar uses '' fr 'all' options, nt the string 'All' - pass undefined whn empty
      region: filters.region || undefined,
      type: filters.type || undefined,
      amenities: {
        wheelchairAccess: filters.amenities.wheelchairAccess,
        babyChanging: filters.amenities.babyChanging,
        unisex: filters.amenities.unisex
      }
    });
    
    //~ clear selected location whn filters change, prevent map frm re-centering on prev select * but only whn new filters hide it: filterbar also notifies once on mount, which used to wipe pin preselected by shared link
    setSelectedLocation(prev => (prev && filtered.some(loc => loc.id === prev.id) ? prev : null));
    setFilteredLocations(filtered);
  };
  
  //& calculate stats fr header
  const totalLocations = allLocations.length;
  const filteredCount = filteredLocations.length;
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto py-4 px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            {/* icon.svg lives in src/app so next serves it at /icon.svg & uses it as favicon */}
            <Link href="/about" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:opacity-80 transition-opacity" title="About TWB">
              <TwbIcon size={30} />
              TWB
            </Link>
          </h1>
          <div className="flex items-center gap-4">
            {!isLoading && (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Showing {filteredCount} of {totalLocations} locations
              </p>
            )}
            {/* icon ctrls grouped tight so they read as 1 cluster */}
            <div className="flex items-center gap-1">
              <FeedbackLink />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto py-6 px-4">
        {isLoading ? (
          <div className="h-[70vh] flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent">
                <span className="sr-only">Loading...</span>
              </div>
              <p className="mt-2 text-gray-600 dark:text-gray-300">Loading toilet locations...</p>
            </div>
          </div>
        ) : (
          <>
          {pinMissing && (
            <div className="mb-4 flex items-start justify-between gap-3 rounded-lg bg-white dark:bg-gray-800 shadow px-4 py-3 text-sm text-gray-700 dark:text-gray-200">
              <p>That shared toilet is no longer on the map - it may have been renamed or removed. Here are all the others.</p>
              <button
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                onClick={() => setPinMissing(false)}
                aria-label="Dismiss"
              >
                ✕
              </button>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <Map 
                locations={filteredLocations} 
                selectedLocation={selectedLocation} 
                selectionSeq={selectionSeq}
                onSelectLocation={handleLocationSelect}
              />
            </div>
            
            <div className="space-y-4">
              <FilterBar 
                locations={allLocations}
                onFilterChange={handleFilterChange} 
              />
              <ListView 
                locations={filteredLocations} 
                onSelectLocation={handleLocationSelect} 
              />
            </div>
          </div>
          </>
        )}
      </main>
      
      <footer className="bg-white dark:bg-gray-800 shadow-inner mt-8 py-4">
        <div className="container mx-auto px-4 text-center text-sm text-blue-600 dark:text-blue-400">
          <p>
            <Link href="/about" className="hover:underline" title="About TWB">
              © {new Date().getFullYear()} TWB - Toilets with Bidets
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
