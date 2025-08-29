import React from "react";
import NavBar from "../navbar/NavBar";
import CenterText from "../center/CenterText";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Black from "./Black";

const App = (props) => {
 
  
  const pageRef = React.useRef(null);

  useGSAP(() => {
    gsap.from(pageRef.current, {
      opacity: 0,
      delay: 1.8,
      duration: 1,
      y:50,
      scale:1.05
    });
  });

  return (
    <>
      {/* screen which moving up */}
      <Black />
      {/* this landing page landing page  */}
      <div ref={pageRef} className="opacity-1 h-screen w-full bg-cover bg-center  bg-[url(https://images.prismic.io/arock-website-2023/d4147892-cb03-4582-af32-326bb109803f_AROCK-_1502.jpg?fm=webp&q=100&fit=crop)]">
        <NavBar menuOpen={props.menuOpen} setMenuOpen={props.setMenuOpen}/>
        <CenterText />
      </div>
      </>
  );
};

export default App;
