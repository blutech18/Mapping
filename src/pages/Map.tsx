import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import { Icon } from 'leaflet';
import { getAllSections, getSectionById, getPlotById } from '../data/mockData';
import { CemeterySection, Plot, Interment } from '../types';
import { MapPin, Navigation, User, Calendar, Info } from 'lucide-react';

// Custom marker icons
const createMarkerIcon = (color: string) => {
  return new Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    shadowSize: [41, 41],
  });
};

const sectionIcon = createMarkerIcon('green');
const plotIcon = createMarkerIcon('blue');
const selectedIcon = createMarkerIcon('red');
const userLocationIcon = createMarkerIcon('orange');

// Component to set view based on selected location
const MapViewSetter = ({ coordinates }: { coordinates: [number, number] }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(coordinates, 18);
  }, [coordinates, map]);
  return null;
};

const CemeteryMap: React.FC = () => {
  const [searchParams] = useSearchParams();
  const sections = getAllSections();
  
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [selectedLocationType, setSelectedLocationType] = useState<string | null>(null);
  const [selectedSection, setSelectedSection] = useState<CemeterySection | null>(null);
  const [selectedPlot, setSelectedPlot] = useState<Plot | null>(null);
  const [selectedInterment, setSelectedInterment] = useState<Interment | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [mockRoute, setMockRoute] = useState<[number, number][] | null>(null);
  
  const centerCoordinates: [number, number] = [14.5995, 121.0364]; // Default center
  
  // Process URL parameters
  useEffect(() => {
    const id = searchParams.get('id');
    const type = searchParams.get('type');
    
    if (id && type) {
      setSelectedLocationId(id);
      setSelectedLocationType(type);
      
      if (type === 'section') {
        const section = getSectionById(id);
        if (section) {
          setSelectedSection(section);
          setSelectedPlot(null);
          setSelectedInterment(null);
        }
      } else if (type === 'plot') {
        const plot = getPlotById(id);
        if (plot) {
          const section = getSectionById(plot.section_id);
          setSelectedSection(section || null);
          setSelectedPlot(plot);
          setSelectedInterment(plot.interment || null);
        }
      } else if (type === 'interment') {
        // Find interment by id
        for (const section of sections) {
          for (const plot of section.plots) {
            if (plot.interment && plot.interment.id === id) {
              setSelectedSection(section);
              setSelectedPlot(plot);
              setSelectedInterment(plot.interment);
              break;
            }
          }
        }
      }
    }
  }, [searchParams, sections]);
  
  // Simulate user location
  const simulateUserLocation = () => {
    // Generate a random location near the cemetery
    const latOffset = (Math.random() - 0.5) * 0.001;
    const lngOffset = (Math.random() - 0.5) * 0.001;
    
    setUserLocation([centerCoordinates[0] + latOffset, centerCoordinates[1] + lngOffset]);
  };
  
  // Generate a mock route from user location to selected plot
  const generateMockRoute = () => {
    if (!userLocation || !selectedPlot) return;
    
    const plotCoords = selectedPlot.coordinates;
    const userCoords = userLocation;
    
    // Create a simple path with a few points between user and plot
    const path: [number, number][] = [userCoords];
    
    // Add 2-3 intermediate points
    const pointCount = 2 + Math.floor(Math.random() * 2);
    for (let i = 1; i <= pointCount; i++) {
      const ratio = i / (pointCount + 1);
      const lat = userCoords[0] + ratio * (plotCoords[0] - userCoords[0]);
      const lng = userCoords[1] + ratio * (plotCoords[1] - userCoords[1]);
      
      // Add slight randomness to make it look like a real path
      const latOffset = (Math.random() - 0.5) * 0.0002;
      const lngOffset = (Math.random() - 0.5) * 0.0002;
      
      path.push([lat + latOffset, lng + lngOffset]);
    }
    
    path.push(plotCoords);
    setMockRoute(path);
  };
  
  // Get coordinates for map center
  const getMapCenter = (): [number, number] => {
    if (selectedPlot) return selectedPlot.coordinates;
    if (selectedSection) return selectedSection.coordinates;
    return centerCoordinates;
  };
  
  // Clear selection
  const clearSelection = () => {
    setSelectedSection(null);
    setSelectedPlot(null);
    setSelectedInterment(null);
    setSelectedLocationId(null);
    setSelectedLocationType(null);
  };

  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="font-heading text-3xl font-semibold mb-2">Cemetery Map</h1>
        <p className="text-gray-600">
          Interactive map of Bolonsori Public Cemetery. Navigate between sections and plots.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* Map */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <MapContainer 
              center={getMapCenter()} 
              zoom={18} 
              scrollWheelZoom={true} 
              style={{ height: '70vh', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* User location */}
              {userLocation && (
                <Marker position={userLocation} icon={userLocationIcon}>
                  <Popup>Your current location</Popup>
                </Marker>
              )}
              
              {/* Section markers */}
              {sections.map((section) => (
                <Marker 
                  key={section.id} 
                  position={section.coordinates}
                  icon={selectedSection?.id === section.id ? selectedIcon : sectionIcon}
                  eventHandlers={{
                    click: () => {
                      setSelectedSection(section);
                      setSelectedPlot(null);
                      setSelectedInterment(null);
                    }
                  }}
                >
                  <Popup>
                    <div>
                      <h3 className="font-medium">{section.name}</h3>
                      <p className="text-sm">{section.plots.length} plots</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
              
              {/* Plot markers for selected section */}
              {selectedSection && selectedSection.plots.map((plot) => (
                <Marker 
                  key={plot.id} 
                  position={plot.coordinates}
                  icon={selectedPlot?.id === plot.id ? selectedIcon : plotIcon}
                  eventHandlers={{
                    click: () => {
                      setSelectedPlot(plot);
                      setSelectedInterment(plot.interment || null);
                    }
                  }}
                >
                  <Popup>
                    <div>
                      <h3 className="font-medium">Plot {plot.plot_number}</h3>
                      <p className="text-sm">Status: {plot.status}</p>
                      {plot.interment && (
                        <p className="text-sm">
                          {plot.interment.first_name} {plot.interment.last_name}
                        </p>
                      )}
                    </div>
                  </Popup>
                </Marker>
              ))}
              
              {/* Update map view when selection changes */}
              <MapViewSetter coordinates={getMapCenter()} />
              
              {/* Mock navigation route */}
              {mockRoute && mockRoute.length > 1 && (
                <>
                  {mockRoute.slice(0, -1).map((point, index) => (
                    <Circle 
                      key={index}
                      center={point}
                      radius={1}
                      pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 1 }}
                    />
                  ))}
                </>
              )}
            </MapContainer>
          </div>
          
          {/* Map controls */}
          <div className="flex justify-between mt-4 flex-wrap gap-2">
            <div>
              <button 
                onClick={clearSelection}
                className="btn btn-outline mr-2"
              >
                Clear Selection
              </button>
              
              <button 
                onClick={simulateUserLocation}
                className="btn btn-outline mr-2"
              >
                <Navigation className="h-4 w-4 mr-1" />
                Simulate My Location
              </button>
            </div>
            
            {userLocation && selectedPlot && (
              <button 
                onClick={generateMockRoute}
                className="btn btn-primary"
              >
                <Navigation className="h-4 w-4 mr-1" />
                Navigate to Plot
              </button>
            )}
          </div>
        </div>
        
        {/* Information panel */}
        <div>
          <div className="card mb-4">
            <h2 className="text-xl font-heading font-semibold mb-4">
              <Info className="h-5 w-5 inline mr-2" />
              Location Information
            </h2>
            
            {!selectedSection && !selectedPlot && (
              <div className="text-gray-500">
                <p>Select a section or plot on the map to view information.</p>
              </div>
            )}
            
            {selectedSection && (
              <div className="mb-4">
                <h3 className="font-heading font-semibold text-lg mb-2">
                  {selectedSection.name}
                </h3>
                <p className="text-gray-600 mb-2">{selectedSection.description}</p>
                <div className="bg-gray-50 p-3 rounded-md">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>Total Plots:</div>
                    <div className="font-medium">{selectedSection.plots.length}</div>
                    <div>Available:</div>
                    <div className="font-medium">
                      {selectedSection.plots.filter(p => p.status === 'available').length}
                    </div>
                    <div>Occupied:</div>
                    <div className="font-medium">
                      {selectedSection.plots.filter(p => p.status === 'occupied').length}
                    </div>
                    <div>Reserved:</div>
                    <div className="font-medium">
                      {selectedSection.plots.filter(p => p.status === 'reserved').length}
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {selectedPlot && (
              <div className="border-t border-gray-200 pt-4 mt-4">
                <h3 className="font-heading font-medium mb-2">
                  Plot {selectedPlot.plot_number}
                </h3>
                <div className="bg-gray-50 p-3 rounded-md mb-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>Status:</div>
                    <div className="font-medium capitalize">
                      <span className={
                        selectedPlot.status === 'available' ? 'text-green-600' :
                        selectedPlot.status === 'reserved' ? 'text-amber-600' :
                        'text-red-600'
                      }>
                        {selectedPlot.status}
                      </span>
                    </div>
                    <div>Section:</div>
                    <div className="font-medium">{selectedSection?.name}</div>
                  </div>
                </div>
              </div>
            )}
            
            {selectedInterment && (
              <div className="border-t border-gray-200 pt-4 mt-4">
                <h3 className="font-heading font-medium mb-2">
                  {selectedInterment.first_name} {selectedInterment.last_name}
                </h3>
                <div className="bg-gray-50 p-3 rounded-md mb-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>Born:</div>
                    <div className="font-medium">
                      {selectedInterment.birth_date ? new Date(selectedInterment.birth_date).toLocaleDateString() : 'Unknown'}
                    </div>
                    <div>Died:</div>
                    <div className="font-medium">
                      {new Date(selectedInterment.death_date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                
                {selectedInterment.memorial_info && (
                  <div className="mb-4">
                    <p className="text-sm italic">"{selectedInterment.memorial_info}"</p>
                  </div>
                )}
                
                {selectedInterment.media && selectedInterment.media.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Memorial Photos</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedInterment.media.map((media) => (
                        <div key={media.id} className="relative">
                          <img 
                            src={media.url} 
                            alt={media.caption || "Memorial photo"}
                            className="w-full h-auto rounded-md object-cover"
                            style={{ height: '100px' }}
                          />
                          {media.caption && (
                            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1">
                              {media.caption}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* AR Placeholder */}
          <div className="card bg-secondary bg-opacity-10 border border-secondary border-opacity-20">
            <div className="flex items-center mb-3">
              <div className="p-2 bg-secondary bg-opacity-20 rounded-full mr-3">
                <div className="text-secondary">AR</div>
              </div>
              <h3 className="font-heading font-semibold">Augmented Reality</h3>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              Experience AR features to help navigate to graves and view virtual memorials.
            </p>
            <button 
              className="btn btn-secondary w-full flex justify-center items-center"
              disabled
            >
              AR Navigation (Coming Soon)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CemeteryMap;