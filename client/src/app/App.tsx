import ThemeProvider from "../providers/theme-provider";
import AppRouter from "./router";
import "../styles/index.css";

function App() {
  return (
    <ThemeProvider>
      <AppRouter />
    </ThemeProvider>
  );
}

export default App;
