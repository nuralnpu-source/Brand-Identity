
import React from 'react';
import { BrandIdentity, ExpandedColorGroup } from '../types';
import LogoDisplay from './LogoDisplay';
import ColorPalette from './ColorPalette';
import FontPairings from './FontPairings';
import Button from './Button'; // Import the Button component
import ExpandedColorPaletteDisplay from './ExpandedColorPaletteDisplay'; // New component

interface BrandDashboardProps {
  brandIdentity: BrandIdentity | null;
  companyMission: string;
  onExpandColorPalette: (baseColors: BrandIdentity['colorPalette']) => void;
  isExpandingPalette: boolean;
}

// Declare jsPDF globally
declare const jspdf: any;

// Helper to convert hex to RGB
const hexToRgb = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
};

const BrandDashboard: React.FC<BrandDashboardProps> = ({
  brandIdentity,
  companyMission,
  onExpandColorPalette,
  isExpandingPalette,
}) => {
  if (!brandIdentity) {
    return null; // Or render a placeholder/message
  }

  const handleExportToPdf = () => {
    const { jsPDF } = jspdf;
    const doc = new jsPDF();
    let yOffset = 20;

    // Set basic font
    doc.setFont('helvetica');

    // Title
    doc.setFontSize(24);
    doc.text('Your Brand Bible', 10, yOffset);
    yOffset += 10;

    doc.setFontSize(14);
    doc.setTextColor(100);
    doc.text(`Generated for: ${companyMission}`, 10, yOffset);
    yOffset += 15;

    doc.setFontSize(12);
    doc.setTextColor(0); // Reset text color to black
    const introText = doc.splitTextToSize(
      "This Brand Bible provides essential guidelines for your company's visual and typographical identity. Use these elements consistently across all your communications to build a strong and recognizable brand presence.",
      180
    );
    doc.text(introText, 10, yOffset);
    yOffset += introText.length * 7 + 10; // Adjust yOffset based on text length and line height

    // Logos Section
    doc.setFontSize(18);
    doc.text('Logos', 10, yOffset);
    yOffset += 8;
    doc.setLineWidth(0.5);
    doc.line(10, yOffset, 200, yOffset); // Underline
    yOffset += 10;

    doc.setFontSize(14);
    if (brandIdentity.primaryLogoUrls.length > 0) {
      brandIdentity.primaryLogoUrls.forEach((logoUrl, index) => {
        const logoType = ['Square', 'Horizontal', 'Vertical'][index] || `Variation ${index + 1}`;
        doc.text(`Primary Logo (${logoType}):`, 10, yOffset);
        yOffset += 5;
        doc.addImage(logoUrl, 'PNG', 15, yOffset, 50, 50, `primary-logo-${index}`);
        yOffset += 60; // Space for image and a bit below

        if (yOffset > 270) { // Check for new page
          doc.addPage();
          yOffset = 20;
          doc.setFontSize(18);
          doc.text('Logos (continued)', 10, yOffset);
          yOffset += 15;
          doc.setFontSize(14);
        }
      });
    } else {
      doc.text('Primary Logos: Not generated.', 10, yOffset);
      yOffset += 10;
    }

    if (brandIdentity.secondaryMarkUrl) {
      doc.text('Secondary Mark:', 10, yOffset);
      yOffset += 5;
      doc.addImage(brandIdentity.secondaryMarkUrl, 'PNG', 15, yOffset, 50, 50, 'secondary-mark');
      yOffset += 60;
    } else {
      doc.text('Secondary Mark: Not generated.', 10, yOffset);
      yOffset += 10;
    }

    if (yOffset > 250) { // Check for new page if content exceeds current page
      doc.addPage();
      yOffset = 20;
    }

    // Color Palette Section
    doc.setFontSize(18);
    doc.text('Color Palette', 10, yOffset);
    yOffset += 8;
    doc.setLineWidth(0.5);
    doc.line(10, yOffset, 200, yOffset); // Underline
    yOffset += 10;

    doc.setFontSize(12);
    if (brandIdentity.colorPalette.length > 0) {
      brandIdentity.colorPalette.forEach((color, index) => {
        const rgb = hexToRgb(color.hex);
        if (rgb) {
          doc.setFillColor(rgb.r, rgb.g, rgb.b);
          doc.rect(15, yOffset, 10, 10, 'F'); // Color swatch
        }
        doc.text(`${color.name} (${color.hex}): ${color.usage}`, 30, yOffset + 8);
        yOffset += 20;

        if (yOffset > 270 && index < brandIdentity.colorPalette.length - 1) { // Check for new page
          doc.addPage();
          yOffset = 20;
          doc.setFontSize(18);
          doc.text('Color Palette (continued)', 10, yOffset);
          yOffset += 15;
          doc.setFontSize(12);
        }
      });
    } else {
      doc.text('No color palette generated.', 10, yOffset);
      yOffset += 10;
    }

    // Expanded Color Palette Section (if available)
    if (brandIdentity.expandedColorPalette && brandIdentity.expandedColorPalette.length > 0) {
      if (yOffset > 240) { // Check for new page before starting new section
        doc.addPage();
        yOffset = 20;
      }
      doc.setFontSize(18);
      doc.text('Expanded Color Palette', 10, yOffset);
      yOffset += 8;
      doc.setLineWidth(0.5);
      doc.line(10, yOffset, 200, yOffset); // Underline
      yOffset += 10;

      doc.setFontSize(12);
      brandIdentity.expandedColorPalette.forEach((group, groupIndex) => {
        // Base Color
        let rgb = hexToRgb(group.baseColor.hex);
        if (rgb) {
          doc.setFillColor(rgb.r, rgb.g, rgb.b);
          doc.rect(15, yOffset, 10, 10, 'F');
        }
        doc.setFont('helvetica', 'bold');
        doc.text(`Base: ${group.baseColor.name} (${group.baseColor.hex})`, 30, yOffset + 8);
        doc.setFont('helvetica', 'normal');
        yOffset += 15;
        const baseUsage = doc.splitTextToSize(`Usage: ${group.baseColor.usage}`, 170);
        doc.text(baseUsage, 20, yOffset);
        yOffset += baseUsage.length * 7 + 5;

        // Shades
        if (group.shades.length > 0) {
          doc.setFont('helvetica', 'bold');
          doc.text('Shades:', 20, yOffset);
          doc.setFont('helvetica', 'normal');
          yOffset += 7;
          group.shades.forEach(color => {
            rgb = hexToRgb(color.hex);
            if (rgb) {
              doc.setFillColor(rgb.r, rgb.g, rgb.b);
              doc.rect(25, yOffset, 8, 8, 'F');
            }
            doc.text(`${color.name} (${color.hex}): ${color.usage}`, 38, yOffset + 6);
            yOffset += 15;
          });
        }
        yOffset += 5;

        // Tints
        if (group.tints.length > 0) {
          doc.setFont('helvetica', 'bold');
          doc.text('Tints:', 20, yOffset);
          doc.setFont('helvetica', 'normal');
          yOffset += 7;
          group.tints.forEach(color => {
            rgb = hexToRgb(color.hex);
            if (rgb) {
              doc.setFillColor(rgb.r, rgb.g, rgb.b);
              doc.rect(25, yOffset, 8, 8, 'F');
            }
            doc.text(`${color.name} (${color.hex}): ${color.usage}`, 38, yOffset + 6);
            yOffset += 15;
          });
        }
        yOffset += 10; // Space between color groups

        if (yOffset > 260 && groupIndex < brandIdentity.expandedColorPalette.length - 1) {
          doc.addPage();
          yOffset = 20;
          doc.setFontSize(18);
          doc.text('Expanded Color Palette (continued)', 10, yOffset);
          yOffset += 15;
          doc.setFontSize(12);
        }
      });
    }


    // Check for new page
    if (yOffset > 250) {
      doc.addPage();
      yOffset = 20;
    }

    // Font Pairings Section
    doc.setFontSize(18);
    doc.text('Font Pairings', 10, yOffset);
    yOffset += 8;
    doc.setLineWidth(0.5);
    doc.line(10, yOffset, 200, yOffset); // Underline
    yOffset += 10;

    doc.setFontSize(12);
    if (brandIdentity.fontPairings.length > 0) {
      brandIdentity.fontPairings.forEach((font, index) => {
        doc.setFont('helvetica', 'bold');
        doc.text(`${font.type.charAt(0).toUpperCase() + font.type.slice(1)} Font:`, 15, yOffset);
        doc.setFont('helvetica', 'normal');
        yOffset += 7;
        doc.text(`Family: ${font.family}`, 20, yOffset);
        yOffset += 7;
        const fontUsage = doc.splitTextToSize(`Usage: ${font.usage}`, 170);
        doc.text(fontUsage, 20, yOffset);
        yOffset += fontUsage.length * 7;
        doc.textWithLink('View on Google Fonts', 20, yOffset + 5, { url: font.googleFontsLink });
        yOffset += 15;

        if (yOffset > 270 && index < brandIdentity.fontPairings.length - 1) { // Check for new page
          doc.addPage();
          yOffset = 20;
          doc.setFontSize(18);
          doc.text('Font Pairings (continued)', 10, yOffset);
          yOffset += 15;
          doc.setFontSize(12);
        }
      });
    } else {
      doc.text('No font pairings generated.', 10, yOffset);
      yOffset += 10;
    }

    const fileName = `Brand_Bible__${companyMission.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
    doc.save(fileName);
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Your Brand Bible</h2>
        <p className="text-indigo-600 font-medium mb-4">Generated for: <span className="text-gray-700 italic">{companyMission}</span></p>
        <p className="text-gray-600 mb-4">
          This Brand Bible provides essential guidelines for your company's visual and typographical identity.
          Use these elements consistently across all your communications to build a strong and recognizable brand presence.
        </p>
        <Button onClick={handleExportToPdf} variant="secondary" className="w-full sm:w-auto mt-4">
          <span className="material-icons mr-2">download</span> Export to PDF
        </Button>
      </div>

      <LogoDisplay
        primaryLogoUrls={brandIdentity.primaryLogoUrls}
        secondaryMarkUrl={brandIdentity.secondaryMarkUrl}
        companyMission={companyMission} // Pass companyMission here
      />

      <ColorPalette colors={brandIdentity.colorPalette} />

      {brandIdentity.colorPalette.length > 0 && (
        <div className="flex justify-center mt-4 mb-8">
          <Button
            onClick={() => onExpandColorPalette(brandIdentity.colorPalette)}
            loading={isExpandingPalette}
            disabled={isExpandingPalette}
            variant="outline"
          >
            <span className="material-icons mr-2">palette</span> Generate Expanded Palette
          </Button>
        </div>
      )}

      {brandIdentity.expandedColorPalette && brandIdentity.expandedColorPalette.length > 0 && (
        <ExpandedColorPaletteDisplay expandedPalette={brandIdentity.expandedColorPalette} />
      )}

      <FontPairings fonts={brandIdentity.fontPairings} />
    </div>
  );
};

export default BrandDashboard;
