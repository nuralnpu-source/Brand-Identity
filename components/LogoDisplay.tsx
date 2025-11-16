
import React, { useCallback } from 'react';
import Button from './Button'; // Import the Button component

interface LogoDisplayProps {
  primaryLogoUrl: string | null;
  secondaryMarkUrl: string | null;
  companyMission: string; // Add companyMission to props
}

const LogoDisplay: React.FC<LogoDisplayProps> = ({ primaryLogoUrl, secondaryMarkUrl, companyMission }) => {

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

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Logos</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="text-lg font-semibold text-gray-700 mb-2">Primary Logo</h4>
          <div className="w-full bg-gray-100 flex items-center justify-center p-4 rounded-md border border-dashed border-gray-300 min-h-[200px] aspect-square">
            {primaryLogoUrl ? (
              <img src={primaryLogoUrl} alt="Primary Brand Logo" className="max-w-full max-h-[180px] object-contain" />
            ) : (
              <span className="text-gray-500">No primary logo generated yet.</span>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-2">The main visual identifier for your brand.</p>
          {primaryLogoUrl && (
            <Button
              onClick={() => handleDownload(primaryLogoUrl, `primary_logo_${missionSlug}.png`)}
              variant="secondary"
              size="sm"
              className="mt-3 w-full"
            >
              <span className="material-icons mr-1 text-base">download</span> Download Primary Logo
            </Button>
          )}
        </div>
        <div>
          <h4 className="text-lg font-semibold text-gray-700 mb-2">Secondary Mark</h4>
          <div className="w-full bg-gray-100 flex items-center justify-center p-4 rounded-md border border-dashed border-gray-300 min-h-[200px] aspect-square">
            {secondaryMarkUrl ? (
              <img src={secondaryMarkUrl} alt="Secondary Brand Mark" className="max-w-full max-h-[180px] object-contain" />
            ) : (
              <span className="text-gray-500">No secondary mark generated yet.</span>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-2">A versatile icon or simplified version of your logo.</p>
          {secondaryMarkUrl && (
            <Button
              onClick={() => handleDownload(secondaryMarkUrl, `secondary_mark_${missionSlug}.png`)}
              variant="secondary"
              size="sm"
              className="mt-3 w-full"
            >
              <span className="material-icons mr-1 text-base">download</span> Download Secondary Mark
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LogoDisplay;
