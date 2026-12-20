import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid2 from '@mui/material/Grid2';
import Button from '@mui/material/Button';
import { varAlpha } from 'src/theme/styles';
import Iconify from 'src/components/iconify';
import { useTranslation } from 'react-i18next';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

// ----------------------------------------------------------------------

const APP_URL = import.meta.env.VITE_APP_URL ?? '#';
const ANDROID_APP_URL = import.meta.env.VITE_ANDROID_APP_URL as string | undefined;
const IOS_APP_URL = import.meta.env.VITE_IOS_APP_URL as string | undefined;

const HIGHLIGHTS = [
  { key: 'realtime', icon: 'solar:refresh-circle-bold-duotone', color: 'primary' },
  { key: 'quickEntry', icon: 'solar:bolt-bold-duotone', color: 'warning' },
  { key: 'complete', icon: 'solar:wallet-money-bold-duotone', color: 'success' },
  { key: 'experience', icon: 'solar:smartphone-2-bold-duotone', color: 'info' },
] as const;

const MOCKUP_ENVELOPES = [
  { key: 'food', progress: 68, color: 'primary' },
  { key: 'transport', progress: 42, color: 'success' },
  { key: 'leisure', progress: 85, color: 'warning' },
] as const;

const MOCKUP_TABS = [
  { key: 'home', icon: 'solar:home-2-bold', active: true },
  { key: 'envelopes', icon: 'solar:wallet-money-bold', active: false },
  { key: 'goals', icon: 'solar:target-bold', active: false },
  { key: 'profile', icon: 'solar:user-bold', active: false },
] as const;

// ----------------------------------------------------------------------

type Props = {
  id?: string;
};

export function MobileAppSection({ id }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const androidHref = ANDROID_APP_URL || `${APP_URL}/cadastro`;
  const iosHref = IOS_APP_URL || `${APP_URL}/cadastro`;

  return (
    <Box
      component="section"
      id={id}
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: varAlpha(theme.palette.primary.mainChannel, 0.03),
      }}
    >
      <Container maxWidth="lg">
        <Grid2 container spacing={{ xs: 5, md: 8 }} alignItems="center">
          {/* Left column: Copy, highlights & store actions */}
          <Grid2 size={{ xs: 12, md: 6 }}>
            <Stack spacing={3}>
              <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                <Typography variant="overline" color="primary.main">
                  {t('mobileApp.overline')}
                </Typography>
                <Chip
                  size="small"
                  label={t('mobileApp.platformsBadge')}
                  color="primary"
                  variant="outlined"
                  sx={{ fontWeight: 600 }}
                />
              </Stack>

              <Typography variant="h2">{t('mobileApp.title')}</Typography>

              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                {t('mobileApp.description')}
              </Typography>

              {/* Highlights */}
              <Grid2 container spacing={2.5} sx={{ pt: 0.5 }}>
                {HIGHLIGHTS.map((item) => {
                  const colorKey = item.color as keyof typeof theme.palette;
                  const palette = theme.palette[colorKey] as { main: string; mainChannel: string };

                  return (
                    <Grid2 key={item.key} size={{ xs: 12, sm: 6 }}>
                      <Stack direction="row" spacing={1.5} alignItems="flex-start">
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 1.5,
                            bgcolor: varAlpha(palette.mainChannel, 0.12),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <Iconify icon={item.icon} width={22} sx={{ color: palette.main }} />
                        </Box>
                        <Box>
                          <Typography variant="subtitle2" sx={{ mb: 0.25 }}>
                            {t(`mobileApp.highlights.${item.key}.title`)}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ lineHeight: 1.6 }}
                          >
                            {t(`mobileApp.highlights.${item.key}.description`)}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid2>
                  );
                })}
              </Grid2>

              {/* Store buttons */}
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 1 }}>
                <Button
                  variant="contained"
                  size="large"
                  href={androidHref}
                  target={ANDROID_APP_URL ? '_blank' : undefined}
                  rel={ANDROID_APP_URL ? 'noopener noreferrer' : undefined}
                  startIcon={<Iconify icon="logos:google-play-icon" width={22} />}
                  sx={{ px: 3, py: 1.25, justifyContent: 'flex-start' }}
                >
                  <Stack alignItems="flex-start" sx={{ lineHeight: 1.15 }}>
                    <Typography variant="caption" sx={{ opacity: 0.85, fontSize: 10 }}>
                      {t('mobileApp.stores.androidLabel')}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Google Play
                    </Typography>
                  </Stack>
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  href={iosHref}
                  target={IOS_APP_URL ? '_blank' : undefined}
                  rel={IOS_APP_URL ? 'noopener noreferrer' : undefined}
                  startIcon={<Iconify icon="ic:baseline-apple" width={24} />}
                  sx={{ px: 3, py: 1.25, justifyContent: 'flex-start' }}
                >
                  <Stack alignItems="flex-start" sx={{ lineHeight: 1.15 }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: 10 }}>
                      {t('mobileApp.stores.iosLabel')}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      App Store
                    </Typography>
                  </Stack>
                </Button>
              </Stack>

              <Typography variant="caption" color="text.secondary">
                {t('mobileApp.syncNote')}
              </Typography>
            </Stack>
          </Grid2>

          {/* Right column: Smartphone preview mockup */}
          <Grid2 size={{ xs: 12, md: 6 }}>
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
                {/* Phone screen */}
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
                      ProjectEVE
                    </Typography>
                    <Chip
                      size="small"
                      icon={<Iconify icon="solar:refresh-bold" width={14} />}
                      label={t('mobileApp.mockup.synced')}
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
                        {t('mobileApp.mockup.availableBalance')}
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.25 }}>
                        {t('mobileApp.mockup.balanceValue')}
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                        <Iconify icon="solar:shield-check-bold" width={16} />
                        <Typography variant="caption" sx={{ opacity: 0.9 }}>
                          {t('mobileApp.mockup.envelopesActive')}
                        </Typography>
                      </Stack>
                    </Card>
                  </Box>

                  {/* Envelopes list */}
                  <Stack spacing={1.5} sx={{ px: 2.5, pb: 2.5 }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                      {t('mobileApp.mockup.envelopesTitle')}
                    </Typography>

                    {MOCKUP_ENVELOPES.map((env) => (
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
                            {t(`mobileApp.mockup.envelopes.${env.key}.name`)}
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ fontWeight: 600 }}
                          >
                            {t(`mobileApp.mockup.envelopes.${env.key}.amount`)}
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
                    {MOCKUP_TABS.map((tab) => (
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
                          {t(`mobileApp.mockup.tabs.${tab.key}`)}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              </Box>
            </Box>
          </Grid2>
        </Grid2>
      </Container>
    </Box>
  );
}
