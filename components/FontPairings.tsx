
import React from 'react';
import { FontPairing } from '../types';

interface FontPairingsProps {
  fonts: FontPairing[];
}

const FontPairings: React.FC<FontPairingsProps> = ({ fonts }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Font Pairings</h3>
      {fonts.length === 0 ? (
        <p className="text-gray-500">No font pairings generated yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {fonts.map((font, index) => (
            <div key={index} className="p-4 border rounded-md shadow-sm">
              <h4 className="text-lg font-semibold text-gray-700 capitalize mb-2">
                {font.type} Font
              </h4>
              <p className="text-2xl font-bold mb-2" style={{ fontFamily: font.family }}>
                {font.family}
              </p>
              <p className="text-gray-600 mb-2">{font.usage}</p>
              {font.googleFontsLink && (
                <a
                  href={font.googleFontsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:text-indigo-800 text-sm flex items-center"
                >
                  View on Google Fonts
                  <span className="material-icons text-base ml-1">open_in_new</span>
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FontPairings;
