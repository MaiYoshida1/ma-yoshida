import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#f6f7f8",
      paper: "#ffffff",
    },
    text: {
      primary: "#0b1e4b", // ネイビー寄り
    },
    primary: {
      main: "#0b1e4b",
    },
    divider: "rgba(11,30,75,0.18)",
  },
  typography: {
    fontFamily: [
      "Noto Sans JP",
      "system-ui",
      "-apple-system",
      "Segoe UI",
      "Roboto",
      "sans-serif",
    ].join(","),
    h5: {
      letterSpacing: "0.24em",
      fontWeight: 600,
    },
    overline: {
      letterSpacing: "0.22em",
    },
  },
  shape: {
    borderRadius: 6,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          border: "1px solid rgba(11,30,75,0.14)",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        variant: "outlined",
      },
      styleOverrides: {
        root: {
          letterSpacing: "0.08em",
          textTransform: "none",
        },
      },
    },
  },
});
