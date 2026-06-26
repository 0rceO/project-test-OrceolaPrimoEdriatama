
import NavBar from './components/NavBar'
import IdeasList from './components/IdeaList'
import { useEffect, useState } from "react";

import './App.css'


function App() {

  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
 
  return (
   
    <div className="App">
      <NavBar />
      <section className="header flex items-center justify-center flex-col" style={{
          backgroundPositionY: `${offsetY * 0.5}px`,
        }}>
        
        <section className="banner">
          <div className="banner-content text-center">
            <h2 className="banner-title ">Ideas</h2>
            <h3 className="banner-subtitle">Where all our great things begin</h3>
          </div>
        </section>
      </section>
      <section className="content pt-5">
        <div className="content-container">
          <IdeasList />
        </div>
      </section>
    </div>
  )
}

export default App
