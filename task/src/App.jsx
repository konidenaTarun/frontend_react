import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Page1 from "./Appdata";
import Page2 from "./Viewdata";
import Store from "./Store";
function App() {
  const [Count ,setCount] = useState(0)
  return (
  <>
    {/* <div className="head">
      <div className="matter">
        <button> App data</button>
        <button> View data</button>
      </div>
    </div>
    <form>
      <label> Name =</label>
      <input type="text" placeholder="Enter your name"/><br/>
      <label>Price </label>
      <input type="number" placeholder="Enter your Price"/><br/>
      <label> Brand</label>
      <input type="text" placeholder="Enter your Brand"/><br/>
      <label>Size</label>
      <input type="text" placeholder="Enter your Size"/><br/>
      <input type="submit" value="submit"/>
    </form> */}
    <Store.Provider value={{Count,setCount}}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Page1 />} />
          <Route path="/page2" element={<Page2 />} />
        </Routes>
      </BrowserRouter>
    </Store.Provider>
    </>
  );
}
export default App;