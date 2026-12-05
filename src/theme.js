import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "Lato",
  },
  palette: {
    primary: {
      light: "#33af8c",
      main: "#00a278",
      dark: "007153",
      contrastText: "#fff",
    },
  },
});

export default theme;