import "./App.css";
import { BrowserRouter } from "react-router-dom";

import AddVol from "./components/AddVol";
import NavigationBar from "./components/NavigationBar";
import ViewVol from "./components/ViewVol";

function App() {
  return (
    <BrowserRouter>
      <NavigationBar />
      <AddVol />
      <ViewVol/>
    </BrowserRouter>
  );
}

export default App;