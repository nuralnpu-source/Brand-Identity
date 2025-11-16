
import React, { useState, useCallback } from 'react';
import MissionInput from './components/MissionInput';
import BrandDashboard from './components/BrandDashboard';
import LoadingSpinner from './components/LoadingSpinner';
import { BrandIdentity, ExpandedColorGroup, ColorPaletteItem } from './types';
import { generateLogo, generateSecondaryMark, generateBrandElements, generateExpandedColorPalette } from './services/geminiService';

const App: React.FC = () => {
  const [brandIdentity, setBrandIdentity] = useState<BrandIdentity | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingExpandedPalette, setLoadingExpandedPalette] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [companyMission, setCompanyMission] = useState<string>('');

  const handleGenerateBrand = useCallback(async (mission: string) => {
    setLoading(true);
    setError(null);
    setBrandIdentity(null); // Clear previous results
    setCompanyMission(mission);

    try {
      const [primaryLogoUrls, secondaryMarkUrl, brandElements] = await Promise.all([
        generateLogo(mission), // Now returns string[]
        generateSecondaryMark(mission),
        generateBrandElements(mission),
      ]);

      setBrandIdentity({
        primaryLogoUrls, // Assigned directly
        secondaryMarkUrl,
        colorPalette: brandElements.colorPalette,
        fontPairings: brandElements.fontPairings,
        expandedColorPalette: undefined, // Reset expanded palette
      });
    } catch (err: any) {
      console.error("Failed to generate full brand identity:", err);
      setError(`Failed to generate brand identity: ${err.message || 'Unknown error'}. Please try again.`);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleExpandColorPalette = useCallback(async (baseColors: ColorPaletteItem[]) => {
    setLoadingExpandedPalette(true);
    setError(null);
    try {
      const expandedPalette = await generateExpandedColorPalette(baseColors);
      setBrandIdentity(prev => {
        if (!prev) return null;
        return { ...prev, expandedColorPalette: expandedPalette };
      });
    } catch (err: any) {
      console.error("Failed to generate expanded color palette:", err);
      setError(`Failed to expand color palette: ${err.message || 'Unknown error'}. Please try again.`);
    } finally {
      setLoadingExpandedPalette(false);
    }
  }, []);


  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">
          Brand Identity Generator
        </h1>
        <p className="mt-3 text-xl text-gray-500 sm:mt-5 sm:text-2xl">
          Craft your brand's essence with AI-powered logos, colors, and fonts.
        </p>
      </header>

      <MissionInput onGenerate={handleGenerateBrand} loading={loading} />

      {loading && <LoadingSpinner />}

      {error && (
        <div className="mt-8 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative max-w-2xl mx-auto" role="alert">
          <strong className="font-bold">Error! </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {brandIdentity && !loading && (
        <BrandDashboard
          brandIdentity={brandIdentity}
          companyMission={companyMission}
          onExpandColorPalette={handleExpandColorPalette}
          isExpandingPalette={loadingExpandedPalette}
        />
      )}
    </div>
  );
};

export default App;
