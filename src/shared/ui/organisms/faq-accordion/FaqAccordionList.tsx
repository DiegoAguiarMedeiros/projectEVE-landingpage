import Stack from '@mui/material/Stack';
import Accordion from '@mui/material/Accordion';
import Typography from '@mui/material/Typography';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';

import { Iconify } from '../../atoms/iconify';

// ----------------------------------------------------------------------

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqAccordionListProps = {
  items: FaqItem[];
};

export function FaqAccordionList({ items }: FaqAccordionListProps) {
  return (
    <Stack spacing={1}>
      {items.map((item, index) => (
        <Accordion
          key={index}
          disableGutters
          elevation={0}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: '8px !important',
            '&:before': { display: 'none' },
            '&.Mui-expanded': {
              borderColor: 'primary.main',
            },
          }}
        >
          <AccordionSummary
            expandIcon={<Iconify icon="solar:alt-arrow-down-bold" width={20} />}
            sx={{ px: 3, py: 1.5 }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              {item.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 3, pb: 2.5 }}>
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
              {item.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Stack>
  );
}
