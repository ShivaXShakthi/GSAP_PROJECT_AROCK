import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";


const LoadChild = () => {

  const lineRef = React.useRef(null);
  const tl = gsap.timeline();
  useGSAP(() => {
    tl.to(lineRef.current, {
        width: '100%',
        duration: 2,
        delay: 0.7,
        ease: 'expo.out'
        })
    .to(lineRef.current, {
        opacity: 0,
    });
  }, [lineRef]);

  return (
    <div ref={lineRef}className="w-0 h-full bg-white rounded">
      
    </div>
  );
}

export default LoadChild;
