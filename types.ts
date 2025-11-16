
export interface ColorPaletteItem {
  hex: string;
  name: string;
  usage: string;
}

export interface ExpandedColorGroup {
  baseColor: ColorPaletteItem;
  shades: ColorPaletteItem[];
  tints: ColorPaletteItem[];
}

export interface FontPairing {
  type: 'header' | 'body';
  family: string;
  usage: string;
  googleFontsLink: string;
}

export interface BrandIdentity {
  primaryLogoUrls: string[]; // Changed from primaryLogoUrl: string | null;
  secondaryMarkUrl: string | null;
  colorPalette: ColorPaletteItem[];
  fontPairings: FontPairing[];
  expandedColorPalette?: ExpandedColorGroup[];
}
