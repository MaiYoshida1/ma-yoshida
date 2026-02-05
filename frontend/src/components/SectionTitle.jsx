import { Box, Divider, Typography } from "@mui/material";

export default function SectionTitle({ title, subtitle }) {
  return (
    <Box sx={{ textAlign: "center", mb: 3 }}>
      <Typography variant="h4">{title}</Typography>
      <Divider sx={{ mt: 1.5, mx: "auto", maxWidth: 420 }} />
      {subtitle ? (
        <Typography variant="body2" sx={{ mt: 2, color: "text.secondary" }}>
          {subtitle}
        </Typography>
      ) : null}
    </Box>
  );
}
