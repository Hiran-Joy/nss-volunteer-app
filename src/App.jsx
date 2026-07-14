import "./App.css";
import { BrowserRouter } from "react-router-dom";

import AddVol from "./components/AddVol";
import NavigationBar from "./components/NavigationBar";

function App() {
  return (
    <BrowserRouter>
      <NavigationBar />
      <AddVol />
    </BrowserRouter>
  );
}

export default App;