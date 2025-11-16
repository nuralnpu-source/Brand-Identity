
import React, { useState, useCallback } from 'react';
import Button from './Button';

interface MissionInputProps {
  onGenerate: (mission: string) => void;
  loading: boolean;
}

const MissionInput: React.FC<MissionInputProps> = ({ onGenerate, loading }) => {
  const [mission, setMission] = useState<string>('');

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (mission.trim()) {
      onGenerate(mission.trim());
    }
  }, [mission, onGenerate]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Define Your Brand Mission</h2>
      <p className="text-gray-600 mb-6">
        Enter your company's mission statement or a detailed description of your brand.
        The AI will generate your primary logo, secondary marks, a color palette, and font pairings.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="mission" className="block text-sm font-medium text-gray-700 mb-2">
            Company Mission / Brand Description
          </label>
          <textarea
            id="mission"
            name="mission"
            rows={5}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm resize-none"
            placeholder="e.g., 'To provide sustainable, handcrafted wooden furniture that brings warmth and timeless elegance to homes.'"
            value={mission}
            onChange={(e) => setMission(e.target.value)}
            disabled={loading}
            aria-label="Company Mission or Brand Description"
          ></textarea>
        </div>
        <Button
          type="submit"
          loading={loading}
          disabled={!mission.trim()}
          className="w-full"
        >
          Generate Brand Identity
        </Button>
      </form>
    </div>
  );
};

export default MissionInput;
