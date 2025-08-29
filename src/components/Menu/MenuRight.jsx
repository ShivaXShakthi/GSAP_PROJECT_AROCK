import MenuClose from "./MenuClose";

const MenuRight = (props) => {
  return (
    <div className="w-1/3 h-full overflow-hidden relative px-[3.5vw] py-[2vw] text-right">
      <MenuClose  menuOpen={props.menuOpen} setMenuOpen={props.setMenuOpen}/>
    </div>
  );
}
export default MenuRight;