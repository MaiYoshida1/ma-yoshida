import { CssBaseline, Container } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { Routes, Route, Navigate } from "react-router-dom";
import { theme } from "./theme";

import SiteHeader from "./components/SiteHeader";
import MoviesListPage from "./pages/MoviesListPage";
import MovieDetailPage from "./pages/MovieDetailPage";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SiteHeader />

      <Container sx={{ py: { xs: 3, sm: 5 } }}>
        <Routes>
          <Route path="/" element={<Navigate to="/movies" replace />} />
          <Route path="/movies" element={<MoviesListPage />} />
          <Route path="/movies/:id" element={<MovieDetailPage />} />
        </Routes>
      </Container>
    </ThemeProvider>
  );
}
