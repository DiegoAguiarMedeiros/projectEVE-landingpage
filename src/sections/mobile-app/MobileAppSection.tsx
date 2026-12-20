import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Grid2 from '@mui/material/Grid2';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { varAlpha } from 'src/theme/styles';
import { Iconify, IconBadge, PhoneMockup } from 'src/shared/ui';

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

  const androidHref = ANDROID_APP_URL || `${APP_URL}/cadastro`;
  const iosHref = IOS_APP_URL || `${APP_URL}/cadastro`;

  const mockupEnvelopes = MOCKUP_ENVELOPES.map((env) => ({
    key: env.key,
    name: t(`mobileApp.mockup.envelopes.${env.key}.name`),
    amount: t(`mobileApp.mockup.envelopes.${env.key}.amount`),
    progress: env.progress,
    color: env.color,
  }));

  const mockupTabs = MOCKUP_TABS.map((tab) => ({
    key: tab.key,
    label: t(`mobileApp.mockup.tabs.${tab.key}`),
    icon: tab.icon,
    active: tab.active,
  }));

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
                {HIGHLIGHTS.map((item) => (
                  <Grid2 key={item.key} size={{ xs: 12, sm: 6 }}>
                    <Stack direction="row" spacing={1.5} alignItems="flex-start">
                      <IconBadge icon={item.icon} color={item.color} size={40} iconSize={22} />
                      <Box>
                        <Typography variant="subtitle2" sx={{ mb: 0.25 }}>
                          {t(`mobileApp.highlights.${item.key}.title`)}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                          {t(`mobileApp.highlights.${item.key}.description`)}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid2>
                ))}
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
            <PhoneMockup
              syncedLabel={t('mobileApp.mockup.synced')}
              availableBalanceLabel={t('mobileApp.mockup.availableBalance')}
              balanceValue={t('mobileApp.mockup.balanceValue')}
              envelopesActiveLabel={t('mobileApp.mockup.envelopesActive')}
              envelopesTitle={t('mobileApp.mockup.envelopesTitle')}
              envelopes={mockupEnvelopes}
              tabs={mockupTabs}
            />
          </Grid2>
        </Grid2>
      </Container>
    </Box>
  );
}
