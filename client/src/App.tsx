import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Workload from "./pages/Workload";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/workload" element={<Workload />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;