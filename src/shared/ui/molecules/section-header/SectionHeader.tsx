import type { Theme, SxProps } from '@mui/material/styles';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

export type SectionHeaderProps = {
  overline: string;
  title: string;
  overlineColor?: string;
  titleVariant?: 'h2' | 'h3';
  sx?: SxProps<Theme>;
};

export function SectionHeader({
  overline,
  title,
  overlineColor = 'primary.main',
  titleVariant = 'h2',
  sx,
}: SectionHeaderProps) {
  return (
    <Stack
      spacing={1.5}
      alignItems="center"
      sx={{ mb: { xs: 6, md: 8 }, textAlign: 'center', ...sx }}
    >
      <Typography variant="overline" color={overlineColor}>
        {overline}
      </Typography>
      <Typography variant={titleVariant}>{title}</Typography>
    </Stack>
  );
}
