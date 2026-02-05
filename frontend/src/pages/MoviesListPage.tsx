import { useEffect, useMemo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
  Link,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarHalfIcon from "@mui/icons-material/StarHalf";

type Movie = {
  movie_id: number;
  title: string;
  image?: string | null;
  rating?: number | string | null; // 0〜5前提
};

function toNumber(v: unknown): number | null {
  const n = typeof v === "string" ? Number(v) : typeof v === "number" ? v : NaN;
  return Number.isFinite(n) ? n : null;
}

/**
 * 画像の簡易表示：
 * - DBの image が http(s) ならそのまま
 * - それ以外は /images/ 配下にある前提（例: public/images/movie_0001.jpg）
 * - 無い場合はプレースホルダー
 */
function resolvePosterSrc(image?: string | null): string {
  if (!image) return "/images/placeholder.jpg";
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  return `/images/${image}`;
}

/**
 * rating(0〜5) を星で表示（数値も表示する）
 */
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

export default function MoviesListPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("http://127.0.0.1:8088/api/movies");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        const list: Movie[] = Array.isArray(json?.data) ? json.data : [];

        if (mounted) setMovies(list);
      } catch (e: any) {
        if (mounted) setError(e?.message ?? "failed to fetch");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const items = useMemo(() => {
    return movies.map((m) => {
      const ratingNum = toNumber(m.rating); // 0〜5
      return { ...m, ratingNum };
    });
  }, [movies]);

 return (
  <Container maxWidth="lg" sx={{ py: 4 }}>
    <Paper
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,

        // padding 少し増やすだけ
        p: { xs: 3, md: 4 },

        backgroundColor: "background.paper",
      }}
    >
      <Stack spacing={2}>
        {/* ★ ここ削除（説明文消す） */}
        {/* <Box> ... </Box> */}

        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
            <CircularProgress />
          </Box>
        )}

        {!loading && error && <Alert severity="error">{error}</Alert>}

        {!loading && !error && (
          <Box
            sx={{
              display: "grid",
              gap: { xs: 2, sm: 2.5, md: 3 },
              gridTemplateColumns: {
                xs: "repeat(2, minmax(0, 1fr))",
                sm: "repeat(3, minmax(0, 1fr))",
                md: "repeat(4, minmax(0, 1fr))",
              },
              alignItems: "start",
            }}
          >
            {items.map((m) => {
              const poster = resolvePosterSrc(m.image);

              return (
                <Link
                  key={m.movie_id}
                  component={RouterLink}
                  to={`/movies/${m.movie_id}`}
                  underline="none"

                  // 文字色ネイビー寄り
                  sx={{ color: "#0b1f3a", display: "block" }}
                >
                  <Box sx={{ width: "100%" }}>
                    <Box
                      component="img"
                      src={poster}
                      alt={m.title}
                      loading="lazy"
                      onError={(e: any) => {
                        const img = e.currentTarget as HTMLImageElement;
                        if (img.dataset.fallbackApplied === "1") return;
                        img.dataset.fallbackApplied = "1";
                        img.src = "/images/placeholder.jpg";
                      }}
                      sx={{
                        width: "100%",
                        aspectRatio: "3 / 4",
                        objectFit: "cover",
                        display: "block",
                        backgroundColor: "grey.100",
                      }}
                    />

                    <Box sx={{ pt: 1.1 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 700,
                          lineHeight: 1.25,
                          textAlign: "center",
                          color: "#0b1f3a",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          minHeight: "2.5em",
                        }}
                      >
                        {m.title}
                      </Typography>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          mt: 0.6,
                        }}
                      >
                        <Stars rating={(m as any).ratingNum ?? null} />
                      </Box>
                    </Box>
                  </Box>
                </Link>
              );
            })}
          </Box>
        )}
      </Stack>
    </Paper>
  </Container>
);

}
