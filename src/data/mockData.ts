import { CemeterySection, Plot, Interment, Media, FeedbackEntry } from '../types';

// Mock cemetery sections
export const cemeterySections: CemeterySection[] = [
  {
    id: '1',
    name: 'Memorial Garden',
    description: 'A peaceful garden with various memorial plots surrounded by flowers.',
    coordinates: [14.5995, 121.0364],
    plots: []
  },
  {
    id: '2',
    name: 'Family Estate',
    description: 'Private family estate section with exclusive burial plots.',
    coordinates: [14.5994, 121.0362],
    plots: []
  },
  {
    id: '3',
    name: 'Veterans Memorial',
    description: 'Section dedicated to honoring military veterans.',
    coordinates: [14.5997, 121.0366],
    plots: []
  },
  {
    id: '4',
    name: 'Historic Section',
    description: 'Oldest section of the cemetery with monuments from the early 1900s.',
    coordinates: [14.5991, 121.0361],
    plots: []
  }
];

// Generate mock plots for each section
const generatePlots = (sectionId: string, count: number, baseCoords: [number, number]): Plot[] => {
  const plots: Plot[] = [];
  
  for (let i = 0; i < count; i++) {
    const plotNumber = `${sectionId}-${(i + 1).toString().padStart(3, '0')}`;
    
    // Generate slight coordinate variations
    const latOffset = (Math.random() - 0.5) * 0.0005;
    const lngOffset = (Math.random() - 0.5) * 0.0005;
    
    const status = Math.random() > 0.7 ? 'available' : 
                  Math.random() > 0.5 ? 'reserved' : 'occupied';
    
    plots.push({
      id: `plot-${sectionId}-${i + 1}`,
      section_id: sectionId,
      plot_number: plotNumber,
      coordinates: [baseCoords[0] + latOffset, baseCoords[1] + lngOffset],
      status: status as 'occupied' | 'reserved' | 'available'
    });
  }
  
  return plots;
};

// Generate interments for occupied plots
const generateInterments = (plots: Plot[]): void => {
  const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Susan', 'Richard', 'Jessica', 'Joseph', 'Sarah', 'Thomas', 'Karen', 'Charles', 'Nancy'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Rodriguez', 'Wilson', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Hernandez', 'Moore', 'Martin', 'Jackson', 'Thompson', 'White'];
  
  const memorialInfos = [
    'Loving parent and spouse, remembered always.',
    'Forever in our hearts.',
    'Rest in peace, dear friend.',
    'A life well lived.',
    'Beloved by all who knew them.',
    'In God\'s care now.',
    'Treasured memories live forever.',
    'Gone but never forgotten.',
    'Until we meet again.',
    'Always in our thoughts.'
  ];
  
  const currentYear = new Date().getFullYear();
  
  plots.forEach(plot => {
    if (plot.status === 'occupied') {
      const birthYear = currentYear - Math.floor(Math.random() * 90) - 10;
      const deathYear = birthYear + Math.floor(Math.random() * (currentYear - birthYear));
      
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      
      const memorialInfo = memorialInfos[Math.floor(Math.random() * memorialInfos.length)];
      
      const media: Media[] = [];
      
      // Add 0-3 media items
      const mediaCount = Math.floor(Math.random() * 3);
      for (let i = 0; i < mediaCount; i++) {
        media.push({
          id: `media-${plot.id}-${i}`,
          interment_id: `interment-${plot.id}`,
          type: 'image',
          url: `https://images.pexels.com/photos/${1000000 + Math.floor(Math.random() * 500000)}/pexels-photo.jpg`,
          caption: 'Memorial photo'
        });
      }
      
      plot.interment = {
        id: `interment-${plot.id}`,
        plot_id: plot.id,
        first_name: firstName,
        last_name: lastName,
        birth_date: `${birthYear}-${Math.floor(Math.random() * 12) + 1}-${Math.floor(Math.random() * 28) + 1}`,
        death_date: `${deathYear}-${Math.floor(Math.random() * 12) + 1}-${Math.floor(Math.random() * 28) + 1}`,
        memorial_info: memorialInfo,
        media: media
      };
    }
  });
};

// Generate plots for each section
const populatePlots = () => {
  cemeterySections.forEach(section => {
    // Generate between 20-50 plots per section
    const plotCount = Math.floor(Math.random() * 30) + 20;
    section.plots = generatePlots(section.id, plotCount, section.coordinates);
  });

  // Generate interments for all plots across all sections
  const allPlots = cemeterySections.flatMap(section => section.plots);
  generateInterments(allPlots);
};

// Call the function to populate data
populatePlots();

// Mock feedback entries
export const feedbackEntries: FeedbackEntry[] = [
  {
    id: '1',
    user_id: 'user-1',
    subject: 'Map Accuracy',
    message: 'The map was very accurate and helped me find my grandfather\'s grave easily.',
    created_at: '2023-06-15T10:30:00Z'
  },
  {
    id: '2',
    user_id: 'user-2',
    subject: 'Suggestion for Improvement',
    message: 'It would be helpful to have a filter for searching graves by date of death.',
    created_at: '2023-07-22T14:15:00Z'
  },
  {
    id: '3',
    user_id: 'user-3',
    subject: 'Thank You',
    message: 'This app made it so much easier to navigate the cemetery during our visit.',
    created_at: '2023-08-05T09:45:00Z'
  }
];

// Helper functions for accessing mock data
export const getAllSections = (): CemeterySection[] => {
  return cemeterySections;
};

export const getSectionById = (id: string): CemeterySection | undefined => {
  return cemeterySections.find(section => section.id === id);
};

export const getPlotById = (id: string): Plot | undefined => {
  for (const section of cemeterySections) {
    const plot = section.plots.find(plot => plot.id === id);
    if (plot) return plot;
  }
  return undefined;
};

export const searchCemetery = (query: string): any[] => {
  const results: any[] = [];
  const lowerQuery = query.toLowerCase();
  
  // Search sections
  cemeterySections.forEach(section => {
    if (
      section.name.toLowerCase().includes(lowerQuery) ||
      section.description.toLowerCase().includes(lowerQuery)
    ) {
      results.push({
        type: 'section',
        id: section.id,
        name: section.name,
        description: section.description,
        coordinates: section.coordinates
      });
    }
    
    // Search plots and interments
    section.plots.forEach(plot => {
      if (plot.plot_number.toLowerCase().includes(lowerQuery)) {
        results.push({
          type: 'plot',
          id: plot.id,
          name: `Plot ${plot.plot_number}`,
          description: `Located in ${section.name}`,
          coordinates: plot.coordinates
        });
      }
      
      if (plot.interment) {
        const interment = plot.interment;
        const fullName = `${interment.first_name} ${interment.last_name}`.toLowerCase();
        
        if (
          fullName.includes(lowerQuery) ||
          interment.first_name.toLowerCase().includes(lowerQuery) ||
          interment.last_name.toLowerCase().includes(lowerQuery)
        ) {
          results.push({
            type: 'interment',
            id: interment.id,
            name: `${interment.first_name} ${interment.last_name}`,
            description: `Buried in plot ${plot.plot_number}, ${section.name}`,
            coordinates: plot.coordinates
          });
        }
      }
    });
  });
  
  return results;
};

// Statistics for admin dashboard
export const getStats = () => {
  const totalSections = cemeterySections.length;
  const totalPlots = cemeterySections.reduce((sum, section) => sum + section.plots.length, 0);
  const occupiedPlots = cemeterySections.reduce(
    (sum, section) => sum + section.plots.filter(plot => plot.status === 'occupied').length, 
    0
  );
  const reservedPlots = cemeterySections.reduce(
    (sum, section) => sum + section.plots.filter(plot => plot.status === 'reserved').length, 
    0
  );
  const availablePlots = cemeterySections.reduce(
    (sum, section) => sum + section.plots.filter(plot => plot.status === 'available').length, 
    0
  );
  
  return {
    totalSections,
    totalPlots,
    occupiedPlots,
    reservedPlots,
    availablePlots,
    occupancyRate: (occupiedPlots / totalPlots * 100).toFixed(1),
    reservationRate: (reservedPlots / totalPlots * 100).toFixed(1),
    availabilityRate: (availablePlots / totalPlots * 100).toFixed(1)
  };
};

export default {
  cemeterySections,
  feedbackEntries,
  getAllSections,
  getSectionById,
  getPlotById,
  searchCemetery,
  getStats
};