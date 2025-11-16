
import React from 'react';
import { ColorPaletteItem } from '../types';

interface ColorPaletteProps {
  colors: ColorPaletteItem[];
}

const ColorPalette: React.FC<ColorPaletteProps> = ({ colors }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Color Palette</h3>
      {colors.length === 0 ? (
        <p className="text-gray-500">No color palette generated yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {colors.map((color, index) => (
            <div key={index} className="flex flex-col items-start p-4 border rounded-md shadow-sm">
              <div
                className="w-20 h-20 rounded-full mb-3 border-2 border-gray-200"
                style={{ backgroundColor: color.hex }}
              ></div>
              <p className="font-semibold text-gray-800 mb-1">{color.name}</p>
              <p className="text-sm text-gray-600 mb-2">{color.hex}</p>
              <p className="text-sm text-gray-500">{color.usage}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ColorPalette;
