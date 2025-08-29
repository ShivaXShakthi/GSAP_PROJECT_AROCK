import { useGSAP } from "@gsap/react";
import MenuLeft from "./MenuLeft";
import MenuRight from "./MenuRight";
import gsap from "gsap";
import { useRef } from "react";

const MenuPage = (props) => {

    const menuRef = useRef(null);

    useGSAP(() => {

        if(props.menuOpen) {
            gsap.to(menuRef.current, {
                top:0
            });
        } else {
            gsap.to(menuRef.current, {
                top:"100%"
            });
        }
    },[props.menuOpen])


  return (
    <div ref={menuRef} className="bg-[#111] fixed h-screen w-full flex top-full z-50">
        <MenuLeft></MenuLeft>
        <MenuRight  menuOpen={props.menuOpen} setMenuOpen={props.setMenuOpen}></MenuRight>
    </div>
  );
}

export default MenuPage;