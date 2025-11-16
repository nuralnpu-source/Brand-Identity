
import React from 'react';
import { ExpandedColorGroup, ColorPaletteItem } from '../types';

interface ExpandedColorPaletteDisplayProps {
  expandedPalette: ExpandedColorGroup[];
}

const ColorItem: React.FC<{ color: ColorPaletteItem; smallSwatch?: boolean }> = ({ color, smallSwatch = false }) => (
  <div className="flex items-start mb-2 last:mb-0">
    <div
      className={`${smallSwatch ? 'w-6 h-6' : 'w-8 h-8'} rounded-full mr-3 border border-gray-200 flex-shrink-0`}
      style={{ backgroundColor: color.hex }}
      aria-label={`${color.name} color swatch`}
    ></div>
    <div>
      <p className="font-semibold text-gray-800 text-sm">{color.name}</p>
      <p className="text-xs text-gray-600">{color.hex}</p>
      <p className="text-xs text-gray-500 mt-0.5">{color.usage}</p>
    </div>
  </div>
);

const ExpandedColorPaletteDisplay: React.FC<ExpandedColorPaletteDisplayProps> = ({ expandedPalette }) => {
  if (!expandedPalette || expandedPalette.length === 0) {
    return null;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Expanded Color Palette</h3>
      <p className="text-gray-600 mb-6">
        A deeper dive into your brand's colors, including useful shades and tints for varied applications.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {expandedPalette.map((group, groupIndex) => (
          <div key={groupIndex} className="p-4 border rounded-md shadow-sm">
            <h4 className="text-lg font-bold text-gray-800 mb-3">Base Color: {group.baseColor.name}</h4>
            <ColorItem color={group.baseColor} />

            {group.shades.length > 0 && (
              <div className="mt-4 border-t border-gray-100 pt-4">
                <h5 className="font-semibold text-gray-700 mb-2">Shades</h5>
                {group.shades.map((shade, index) => (
                  <ColorItem key={index} color={shade} smallSwatch />
                ))}
              </div>
            )}

            {group.tints.length > 0 && (
              <div className="mt-4 border-t border-gray-100 pt-4">
                <h5 className="font-semibold text-gray-700 mb-2">Tints</h5>
                {group.tints.map((tint, index) => (
                  <ColorItem key={index} color={tint} smallSwatch />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpandedColorPaletteDisplay;
