import type { Theme, SxProps } from '@mui/material/styles';

import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';

// ----------------------------------------------------------------------

export type BrandLogoProps = {
  href?: string;
  fontSize?: number;
  sx?: SxProps<Theme>;
};

export function BrandLogo({ href, fontSize = 20, sx }: BrandLogoProps) {
  const theme = useTheme();

  return (
    <Box
      component={href ? 'a' : 'span'}
      href={href}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
        textDecoration: 'none',
        color: 'text.primary',
        fontWeight: 800,
        fontSize,
        fontFamily: theme.typography.fontSecondaryFamily,
        ...sx,
      }}
    >
      ProjectEVE
    </Box>
  );
}
