import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { TwoOfEveryLib } from "./PackProviders";
import routes from "./routes";


const userTheme = {
  light: {
    "--bg": "#d59a24ff", // override only background
  },
  dark: {
    "--bg": "#ad6c6cff",
  },
};

function App() {
  return (
    <TwoOfEveryLib theme={userTheme}>
      <Router>
        <Routes>
          {routes.map(({ path, element }, i) => (
            <Route key={i} path={path} element={element} />
          ))}
        </Routes>
      </Router>
    </TwoOfEveryLib>
  );
}

export default App;
