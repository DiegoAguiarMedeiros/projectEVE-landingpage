import Box from '@mui/material/Box';
import { varAlpha } from 'src/theme/styles';
import { useTheme } from '@mui/material/styles';

import { Iconify } from '../iconify';

// ----------------------------------------------------------------------

export type IconBadgeColor = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';

export type IconBadgeProps = {
  icon: string;
  color?: IconBadgeColor;
  size?: number;
  iconSize?: number;
  rounded?: 'circle' | 'rounded';
};

export function IconBadge({
  icon,
  color = 'primary',
  size = 48,
  iconSize,
  rounded = 'rounded',
}: IconBadgeProps) {
  const theme = useTheme();
  const palette = theme.palette[color] as { main: string; mainChannel: string };

  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: rounded === 'circle' ? '50%' : 1.5,
        bgcolor: varAlpha(palette.mainChannel, 0.12),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Iconify
        icon={icon}
        width={iconSize ?? Math.round(size * 0.5)}
        sx={{ color: palette.main }}
      />
    </Box>
  );
}
