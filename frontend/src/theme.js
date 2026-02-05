import { createTheme } from "@mui/material/styles";

const navy = "#1f2f56";
const lightBg = "#f3f6f7";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: navy },
    background: {
      default: lightBg,
      paper: "#ffffff",
    },
    text: {
      primary: "#1b2430",
      secondary: "#5a6a80",
    },
    divider: "rgba(31,47,86,0.18)",
  },
  typography: {
    fontFamily: [
      "system-ui",
      "-apple-system",
      "Segoe UI",
      "Roboto",
      "Noto Sans JP",
      "sans-serif",
    ].join(","),
    h4: {
      fontWeight: 600,
      letterSpacing: "0.18em",
      color: navy,
    },
    h6: {
      fontWeight: 600,
      letterSpacing: "0.12em",
      color: navy,
    },
    button: {
      letterSpacing: "0.08em",
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: lightBg,
        },
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: "md",
      },
    },
  },
});
