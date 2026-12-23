import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import App from "./App";
import "./styles.css";

const theme = extendTheme({
  fonts: {
    heading: 'Inter, "Segoe UI", Arial, sans-serif',
    body: 'Inter, "Segoe UI", Arial, sans-serif',
  },
  colors: {
    green: {
      50: "#edf7f1",
      100: "#d8ecdf",
      200: "#b6dbc4",
      300: "#8fc7a5",
      400: "#65ad82",
      500: "#3f8f64",
      600: "#24784f",
      700: "#1b6543",
      800: "#174f37",
      900: "#153829",
    },
  },
  styles: {
    global: {
      body: {
        bg: "#f7f8f5",
        color: "gray.800",
      },
    },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  </StrictMode>,
);
