import { useEffect, useMemo, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarHalfIcon from "@mui/icons-material/StarHalf";

type Movie = {
  movie_id: number;
  title: string;
  country?: string | null;
  release_date?: string | null;
  runtime_minutes?: number | null;
  overview?: string | null;
  image?: string | null;
  genres?: string | null;
  casts?: string | null;
  director?: string | null;
  rating?: number | string | null; // ★ 0〜5 前提
};

function toNumber(v: unknown): number | null {
  const n = typeof v === "string" ? Number(v) : typeof v === "number" ? v : NaN;
  return Number.isFinite(n) ? n : null;
}

function resolvePosterSrc(image?: string | null): string {
  if (!image) return "/images/placeholder.jpg";
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `/images/${image}`;
}

function Stars({ rating }: { rating: number | null }) {
  const raw = rating ?? 0;

  // 0〜5 clamp
  const clamped = Math.max(0, Math.min(5, raw));

  // 0.5刻みに丸め
  const rounded = Math.round(clamped * 2) / 2;

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
      <Box sx={{ display: "flex" }}>
        {Array.from({ length: 5 }).map((_, i) => {
          if (rounded >= i + 1) {
            return <StarIcon key={i} sx={{ fontSize: 18, color: "warning.main" }} />;
          }
          if (rounded >= i + 0.5) {
            return <StarHalfIcon key={i} sx={{ fontSize: 18, color: "warning.main" }} />;
          }
          return <StarBorderIcon key={i} sx={{ fontSize: 18, color: "grey.400" }} />;
        })}
      </Box>

      <Typography variant="caption" sx={{ color: "text.secondary" }}>
        {rounded.toFixed(1)}
      </Typography>
    </Box>
  );
}

function fmtDate(iso?: string | null): string {
  if (!iso) return "-";
  return iso;
}

export default function MovieDetailPage() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`http://127.0.0.1:8088/api/movies/${id}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        const item: Movie | null = json?.data ?? null;

        if (mounted) setMovie(item);
      } catch (e: any) {
        if (mounted) setError(e?.message ?? "failed to fetch");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [id]);

  const ratingNum = useMemo(() => toNumber(movie?.rating), [movie]);

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">Movie not found</Alert>
      </Container>
    );
  }

  const poster = resolvePosterSrc(movie.image);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          p: { xs: 2, md: 3 },
          backgroundColor: "background.paper",
        }}
      >
        <Stack spacing={2.5}>
          <Box>
            <Button
              component={RouterLink}
              to="/movies"
              startIcon={<ArrowBackIcon />}
              sx={{ mb: 1 }}
            >
              一覧へ戻る
            </Button>

            <Typography variant="h4" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
              {movie.title}
            </Typography>

            {/* ★ タイトルの下に、値反映の星 */}
            <Box sx={{ mt: 1 }}>
              <Stars rating={ratingNum} />
            </Box>
          </Box>

          <Divider />

          {/* 左：ポスター / 右：情報 */}
          <Box
            sx={{
              display: "grid",
              gap: { xs: 2.5, md: 4 },
              gridTemplateColumns: { xs: "1fr", md: "260px 1fr" },
              alignItems: "start",
            }}
          >
            <Box>
              <Box
                component="img"
                src={poster}
                alt={movie.title}
                loading="lazy"
                onError={(e: any) => {
                  const img = e.currentTarget as HTMLImageElement;
                  if (img.dataset.fallbackApplied === "1") return;
                  img.dataset.fallbackApplied = "1";
                  img.src = "/images/placeholder.jpg";
                }}
                sx={{
                  width: 260,
                  maxWidth: "100%",
                  aspectRatio: "260 / 364", // 指定比率
                  objectFit: "cover",
                  display: "block",
                  backgroundColor: "grey.100",
                }}
              />
            </Box>

            <Stack spacing={1.5}>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                公開日: {fmtDate(movie.release_date)} / 上映時間:{" "}
                {movie.runtime_minutes ? `${movie.runtime_minutes}分` : "-"}
              </Typography>

              <Typography variant="body2">
                <b>ジャンル</b>: {movie.genres ?? "-"}
              </Typography>

              <Typography variant="body2">
                <b>制作国</b>: {movie.country ?? "-"}
              </Typography>

              <Typography variant="body2">
                <b>監督</b>: {movie.director ?? "-"}
              </Typography>

              <Typography variant="body2">
                <b>出演</b>: {movie.casts ?? "-"}
              </Typography>

              <Box sx={{ mt: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 0.5 }}>
                  コメント
                </Typography>
                <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                  {movie.overview ?? "-"}
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Stack>
      </Paper>
    </Container>
  );
}
