import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { IconBadge } from '../../atoms/icon-badge';

// ----------------------------------------------------------------------

export type FeatureBulletProps = {
  text: string;
};

export function FeatureBullet({ text }: FeatureBulletProps) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="flex-start">
      <IconBadge icon="solar:check-bold" size={20} iconSize={12} rounded="circle" />
      <Typography variant="body2" color="text.secondary">
        {text}
      </Typography>
    </Stack>
  );
}
