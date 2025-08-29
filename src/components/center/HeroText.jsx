import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useRef } from 'react';

const HeroText = () => {
const textRef = useRef()

   useGSAP(() => {
    let clutter = "";
    const splittedText = textRef.current.textContent.split("");
    splittedText.forEach(function(char) {
        clutter += `<span className="inline-block">${char}</span>`;
    });
    textRef.current.innerHTML = clutter;
    gsap.from("h1 span", {
        y: 100,
        delay: 2.15,
        opacity: 0,
        stagger: 0.12
    });
    })
  

  return (
    <div>
        <h1 ref={textRef} className='whitespace-nowrap font-black text-center font-[u8] items-center uppercase text-[20vw] leading-[16vw]'>Arock</h1>
    </div>
  );
}

export default HeroText;