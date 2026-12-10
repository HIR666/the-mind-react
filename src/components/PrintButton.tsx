import { PrintRounded } from '@mui/icons-material';
import { Button } from '@mui/material';

export function PrintButton() {
  return <Button className="no-print" variant="outlined" startIcon={<PrintRounded />} onClick={() => window.print()}>اطبع الاستمارة</Button>;
}
