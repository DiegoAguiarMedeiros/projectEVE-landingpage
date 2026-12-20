import type { IconButtonProps } from '@mui/material/IconButton';

import IconButton from '@mui/material/IconButton';
import { useThemeContext } from 'src/context/ThemeContext';

import { Iconify } from '../iconify';

// ----------------------------------------------------------------------

export type ThemeToggleButtonProps = Omit<IconButtonProps, 'onClick'>;

export function ThemeToggleButton(props: ThemeToggleButtonProps) {
  const { mode, toggleTheme } = useThemeContext();

  return (
    <IconButton onClick={toggleTheme} {...props}>
      <Iconify icon={mode === 'light' ? 'solar:moon-bold' : 'solar:sun-bold'} width={20} />
    </IconButton>
  );
}
