
import Homepage from "./pages/homepage";
import Aboutpage from "./pages/aboutpage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserPage from "./pages/userspage";
import Myprovider from "./store";

function App() {

  return (
    <>

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Aboutpage />} />
        <Route path="/user/:id" element={<UserPage />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
