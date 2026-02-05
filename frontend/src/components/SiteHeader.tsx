import { AppBar, Box, Container, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";

export default function SiteHeader() {
  const location = useLocation();

  // ルートで自動判定
  const subtitle = location.pathname.startsWith("/movies/")
    ? "movies detail"
    : "movies list";

  return (
    <AppBar position="static" elevation={0} color="transparent">
      <Toolbar disableGutters sx={{ py: 2 }}>
        <Container sx={{ display: "flex", justifyContent: "center" }}>
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="h6" sx={{ letterSpacing: "0.22em" }}>
              MOVIES
            </Typography>

            <Typography
              variant="caption"
              sx={{ display: "block", mt: 0.5, color: "text.secondary" }}
            >
              {subtitle}
            </Typography>
          </Box>
        </Container>
      </Toolbar>
    </AppBar>
  );
}
