import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { varAlpha } from 'src/theme/styles';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

import { Iconify } from '../../atoms/iconify';

// ----------------------------------------------------------------------

export type PhoneMockupEnvelope = {
  key: string;
  name: string;
  amount: string;
  progress: number;
  color: 'primary' | 'success' | 'warning';
};

export type PhoneMockupTab = {
  key: string;
  label: string;
  icon: string;
  active?: boolean;
};

export type PhoneMockupProps = {
  brandName?: string;
  syncedLabel: string;
  availableBalanceLabel: string;
  balanceValue: string;
  envelopesActiveLabel: string;
  envelopesTitle: string;
  envelopes: PhoneMockupEnvelope[];
  tabs: PhoneMockupTab[];
};

export function PhoneMockup({
  brandName = 'ProjectEVE',
  syncedLabel,
  availableBalanceLabel,
  balanceValue,
  envelopesActiveLabel,
  envelopesTitle,
  envelopes,
  tabs,
}: PhoneMockupProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <Box
        sx={{
          width: '100%',
          maxWidth: 330,
          borderRadius: 5,
          p: 1.5,
          bgcolor: isDark ? 'grey.900' : 'grey.800',
          boxShadow: theme.customShadows.z24,
          border: `1px solid ${varAlpha(theme.palette.grey['500Channel'], 0.24)}`,
        }}
      >
        <Box
          sx={{
            borderRadius: 4,
            overflow: 'hidden',
            bgcolor: 'background.default',
            border: `1px solid ${varAlpha(theme.palette.grey['500Channel'], 0.12)}`,
          }}
        >
          {/* Top notch */}
          <Box sx={{ display: 'flex', justifyContent: 'center', pt: 1.25, pb: 0.75 }}>
            <Box
              sx={{
                width: 72,
                height: 6,
                borderRadius: 3,
                bgcolor: varAlpha(theme.palette.grey['500Channel'], 0.28),
              }}
            />
          </Box>

          {/* App header */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ px: 2.5, py: 1 }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 800,
                fontFamily: theme.typography.fontSecondaryFamily,
              }}
            >
              {brandName}
            </Typography>
            <Chip
              size="small"
              icon={<Iconify icon="solar:refresh-bold" width={14} />}
              label={syncedLabel}
              color="success"
              variant="outlined"
              sx={{ height: 24, '& .MuiChip-label': { px: 1, fontSize: 11 } }}
            />
          </Stack>

          {/* Balance summary card */}
          <Box sx={{ px: 2.5, pt: 1, pb: 2 }}>
            <Card
              sx={{
                p: 2,
                borderRadius: 2.5,
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                color: 'primary.contrastText',
                boxShadow: theme.customShadows.primary,
              }}
            >
              <Typography variant="caption" sx={{ opacity: 0.85 }}>
                {availableBalanceLabel}
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.25 }}>
                {balanceValue}
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                <Iconify icon="solar:shield-check-bold" width={16} />
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  {envelopesActiveLabel}
                </Typography>
              </Stack>
            </Card>
          </Box>

          {/* Envelopes list */}
          <Stack spacing={1.5} sx={{ px: 2.5, pb: 2.5 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
              {envelopesTitle}
            </Typography>

            {envelopes.map((env) => (
              <Box
                key={env.key}
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: 'background.paper',
                  border: `1px solid ${varAlpha(theme.palette.grey['500Channel'], 0.12)}`,
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 0.75 }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {env.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {env.amount}
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={env.progress}
                  color={env.color}
                  sx={{ height: 6, borderRadius: 3 }}
                />
              </Box>
            ))}
          </Stack>

          {/* Bottom tab navigation */}
          <Stack
            direction="row"
            justifyContent="space-around"
            sx={{
              py: 1.25,
              px: 1,
              bgcolor: 'background.paper',
              borderTop: `1px solid ${varAlpha(theme.palette.grey['500Channel'], 0.12)}`,
            }}
          >
            {tabs.map((tab) => (
              <Stack
                key={tab.key}
                alignItems="center"
                spacing={0.25}
                sx={{
                  color: tab.active ? 'primary.main' : 'text.disabled',
                }}
              >
                <Iconify icon={tab.icon} width={18} />
                <Typography
                  variant="caption"
                  sx={{ fontSize: 10, fontWeight: tab.active ? 700 : 500 }}
                >
                  {tab.label}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
