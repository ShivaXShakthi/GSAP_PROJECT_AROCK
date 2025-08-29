const MenuClose = (props) => {

const menuBarClose = () => {
    props.setMenuOpen(!props.menuOpen);
};

    return (
        <div onClick={menuBarClose} className="active:scale-y-95 uppercase font-[a4] cursor-pointer hover:opacity-100 transition">
            Close
        </div>
    );
}


export default MenuClose;