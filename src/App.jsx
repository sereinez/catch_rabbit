import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import Stats from "./pages/Stats";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <section className="center">
        <div>
          <h1 className="header">Catch the rabbit</h1>
           </div>
          
<div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stats" element={<Stats />} />

          </Routes>
          
          <div className ="nav" ><Link className="link" to="/stats">
            Stats
          </Link>
          <Link className="link" to="/">
            Game
          </Link>
</div></div>
      

      </section>
      
    </>
  );
}

export default App;
