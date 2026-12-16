import { CloseRounded, MenuRounded, PlaceRounded } from "@mui/icons-material";
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Link as RouterLink, NavLink } from "react-router-dom";
import { venueConfig } from "../config";
import { LogoMark } from "./LogoMark";
import { SocialLinks } from "./SocialLinks";
const nav = [
  { label: "Home", to: "/", end: true },
  { label: "Menu", to: "/menu", end: false },
  { label: "BOARD GAMES", to: "/boardgames", end: false },
  { label: "بولينج", to: "/bowling", end: false },
  // { label: 'المدارس', to: '/school', end: false },
  // { label: 'الطلاب', to: '/student', end: false },
];
const navSx = {
  color: "text.secondary",
  px: 1.5,
  minHeight: 44,
  fontSize: ".83rem",
  borderRadius: 0,
  borderBottom: "2px solid transparent",
  "&:hover": {
    color: "primary.main",
    borderBottomColor: "primary.main",
    bgcolor: "transparent",
  },
  "&.active": { color: "text.primary", borderBottomColor: "primary.main" },
};
function Brand() {
  return (
    <Box
      component={RouterLink}
      to="/"
      aria-label="ذا مايند — الرئيسية"
      sx={{
        color: "inherit",
        textDecoration: "none",
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        flexShrink: 0,
      }}
    >
      <LogoMark sx={{ height: { xs: 30, md: 38 } }} />
      <Box dir="ltr">
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: "1.15rem",
            letterSpacing: ".14em",
            lineHeight: 1.2,
          }}
        >
          THE MIND
        </Typography>
        <Typography
          sx={{
            fontSize: ".52rem",
            letterSpacing: ".12em",
            color: "text.secondary",
            mt: 0.5,
          }}
        >
          {venueConfig.tagline.toUpperCase()}
        </Typography>
      </Box>
    </Box>
  );
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <AppBar
      position="sticky"
      elevation={0}
      className="no-print"
      sx={{
        bgcolor: "background.default",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: "absolute",
          top: -100,
          p: 2,
          bgcolor: "primary.main",
          color: "primary.contrastText",
          "&:focus": { top: 8 },
          zIndex: 1400,
        }}
      >
        انتقل إلى المحتوى
      </Box>
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            minHeight: {
              xs: "calc(var(--mind-header-height) - 1px)",
              sm: "calc(var(--mind-header-height) - 1px)",
              lg: "calc(var(--mind-header-height) - 1px)",
            },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Brand />
          <Stack
            component="nav"
            aria-label="القائمة الرئيسية"
            direction="row"
            spacing={0.5}
            sx={{ display: { xs: "none", lg: "flex" } }}
          >
            {nav.map((item) => (
              <Button key={item.to} component={NavLink} {...item} sx={navSx}>
                {item.label}
              </Button>
            ))}
          </Stack>
          {/* Location and mobile navigation controls at the left end of the RTL bar. */}
          <Stack direction="row" alignItems="center" gap={1}>
            <IconButton
              onClick={() => setOpen(true)}
              aria-label="افتح القائمة"
              aria-expanded={open}
              aria-controls={open ? "mobile-navigation" : undefined}
              sx={{
                display: { lg: "none" },
                color: "text.primary",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <MenuRounded />
            </IconButton>
            <IconButton
              component={RouterLink}
              to="/#location"
              aria-label="Location · الموقع"
              title="Location"
              sx={{
                order: { xs: -1, lg: 0 },
                color: "text.primary",
                border: "1px solid",
                borderColor: "divider",
                "&:hover": {
                  color: "primary.main",
                  borderColor: "primary.main",
                },
              }}
            >
              <PlaceRounded />
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>
      <Drawer
        anchor="right"
        open={open}
        onClose={close}
        PaperProps={{
          sx: {
            width: "min(88vw, 380px)",
            p: 3,
            bgcolor: "background.default",
          },
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 4 }}
        >
          <Brand />
          <IconButton onClick={close} aria-label="اغلق القائمة">
            <CloseRounded />
          </IconButton>
        </Stack>
        <Stack
          component="nav"
          id="mobile-navigation"
          aria-label="قائمة الهاتف"
          gap={1}
        >
          {nav.map((item) => (
            <Button
              key={item.to}
              component={NavLink}
              {...item}
              onClick={close}
              sx={{ ...navSx, justifyContent: "center", fontSize: ".95rem" }}
            >
              {item.label}
            </Button>
          ))}
          <Button
            component={RouterLink}
            to="/#location"
            onClick={close}
            sx={{ ...navSx, justifyContent: "center", fontSize: ".95rem" }}
          >
            Location
          </Button>
        </Stack>
        <Divider sx={{ my: 3 }} />
        <SocialLinks justify="center" onNavigate={close} />
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 3, textAlign: "center" }}
        >
          {venueConfig.address} · <bdi>{venueConfig.phoneDisplay}</bdi>
        </Typography>
      </Drawer>
    </AppBar>
  );
}
