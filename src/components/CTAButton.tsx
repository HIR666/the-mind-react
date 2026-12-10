import { Button, type ButtonProps } from '@mui/material';
import { ArrowBackRounded } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import type { ReactNode } from 'react';

interface CTAButtonProps {
  to?: string;
  children: ReactNode;
  showArrow?: boolean;
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  sx?: ButtonProps['sx'];
  startIcon?: ReactNode;
}

export function CTAButton({ to, children, showArrow = true, variant = 'contained', ...props }: CTAButtonProps) {
  return to ? (
    <Button component={RouterLink} to={to} variant={variant} endIcon={showArrow ? <ArrowBackRounded /> : undefined} {...props}>
      {children}
    </Button>
  ) : (
    <Button variant={variant} endIcon={showArrow ? <ArrowBackRounded /> : undefined} {...props}>
      {children}
    </Button>
  );
}
