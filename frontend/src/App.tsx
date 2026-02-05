import { Container } from "@mui/material";
import { Routes, Route, Navigate } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import MoviesListPage from "./pages/MoviesListPage";
import MovieDetailPage from "./pages/MovieDetailPage";

export default function App() {
  return (
    <>
      <SiteHeader />
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/movies" replace />} />
          <Route path="/movies" element={<MoviesListPage />} />
          <Route path="/movies/:id" element={<MovieDetailPage />} />
        </Routes>
      </Container>
    </>
  );
}
