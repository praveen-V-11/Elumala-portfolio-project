import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WorkExperience from "./workexperience";
function App() {
  return (
    
    <>
      <BrowserRouter>
          <Navbar />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/workexperience" element={<WorkExperience />} />
        </Routes>
      </BrowserRouter>


    

    </>
  );
}

export default App;