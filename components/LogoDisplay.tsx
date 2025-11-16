
import React, { useCallback } from 'react';
import Button from './Button'; // Import the Button component

interface LogoDisplayProps {
  primaryLogoUrls: string[]; // Changed from primaryLogoUrl: string | null;
  secondaryMarkUrl: string | null;
  companyMission: string; // Add companyMission to props
}

const LogoDisplay: React.FC<LogoDisplayProps> = ({ primaryLogoUrls, secondaryMarkUrl, companyMission }) => {

  const slugifyMission = (mission: string) => {
    return mission.toLowerCase()
                  .replace(/[^a-z0-9\s-]/g, '') // Remove non-alphanumeric chars
                  .trim()
                  .replace(/\s+/g, '-') // Replace spaces with -
                  .slice(0, 50); // Limit length for file names
  };

  const handleDownload = useCallback((imageUrl: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const missionSlug = slugifyMission(companyMission);

  const getLogoType = (index: number): string => {
    switch (index) {
      case 0: return 'Square';
      case 1: return 'Horizontal';
      case 2: return 'Vertical';
      default: return `Variation ${index + 1}`;
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Logos & Marks</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {primaryLogoUrls.length > 0 ? (
          primaryLogoUrls.map((logoUrl, index) => (
            <div key={index} className="flex flex-col">
              <h4 className="text-lg font-semibold text-gray-700 mb-2">Primary Logo ({getLogoType(index)})</h4>
              <div className="w-full bg-gray-100 flex items-center justify-center p-4 rounded-md border border-dashed border-gray-300 min-h-[150px] flex-grow">
                <img src={logoUrl} alt={`Primary Brand Logo ${getLogoType(index)}`} className="max-w-full max-h-[130px] object-contain" />
              </div>
              <p className="text-sm text-gray-500 mt-2">A {getLogoType(index).toLowerCase()} lockup for your brand.</p>
              <Button
                onClick={() => handleDownload(logoUrl, `primary_logo_${getLogoType(index).toLowerCase()}_${missionSlug}.png`)}
                variant="secondary"
                size="sm"
                className="mt-3 w-full"
              >
                <span className="material-icons mr-1 text-base">download</span> Download {getLogoType(index)} Logo
              </Button>
            </div>
          ))
        ) : (
          <div className="md:col-span-2 lg:col-span-3 text-gray-500">No primary logos generated yet.</div>
        )}

        {secondaryMarkUrl && (
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold text-gray-700 mb-2">Secondary Mark</h4>
            <div className="w-full bg-gray-100 flex items-center justify-center p-4 rounded-md border border-dashed border-gray-300 min-h-[150px] aspect-square flex-grow">
              <img src={secondaryMarkUrl} alt="Secondary Brand Mark" className="max-w-full max-h-[130px] object-contain" />
            </div>
            <p className="text-sm text-gray-500 mt-2">A versatile icon or simplified version of your logo.</p>
            <Button
              onClick={() => handleDownload(secondaryMarkUrl, `secondary_mark_${missionSlug}.png`)}
              variant="secondary"
              size="sm"
              className="mt-3 w-full"
            >
              <span className="material-icons mr-1 text-base">download</span> Download Secondary Mark
            </Button>
          </div>
        )}
        {!secondaryMarkUrl && primaryLogoUrls.length > 0 && (
          <div className="text-gray-500 md:col-span-1 lg:col-span-1">No secondary mark generated yet.</div>
        )}
      </div>
    </div>
  );
};

export default LogoDisplay;
