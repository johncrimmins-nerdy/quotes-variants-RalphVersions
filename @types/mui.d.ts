import '@mui/material';

declare module '@mui/material/styles' {
  type PaletteColor = {
    contrastText: string;
    dark: string;
    light: string;
    main: string;
  };
  interface Palette {
    amethyst: PaletteColor;
    sapphire: PaletteColor;
  }

  interface PaletteOptions {
    amethyst: PaletteColorOptions;
    sapphire: PaletteColorOptions;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    amethyst: true;
    sapphire: true;
  }
}
