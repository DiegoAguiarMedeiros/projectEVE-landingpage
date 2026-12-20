import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import { SectionHeader, FaqAccordionList } from 'src/shared/ui';

import type { FaqItem } from 'src/shared/ui';

// ----------------------------------------------------------------------

type Props = {
  id?: string;
};

export function FaqSection({ id }: Props) {
  const { t } = useTranslation();

  const items = t('faq.items', { returnObjects: true }) as FaqItem[];

  return (
    <Box component="section" id={id} sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="md">
        <SectionHeader overline={t('faq.title')} title={t('faq.subtitle')} />
        <FaqAccordionList items={items} />
      </Container>
    </Box>
  );
}
