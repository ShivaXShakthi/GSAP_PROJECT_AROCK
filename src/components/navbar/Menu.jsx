import React from 'react';

const Menu = (props) => {

const menuBarOpens = () => {
  props.setMenuOpen(!props.menuOpen);
}


  return ( 
    <div onClick={menuBarOpens} className='active:scale-y-95 font-[a4] uppercase opacity-80 cursor-pointer hover:opacity-100 transition'>
      Menu
    </div>
  );
}


export default Menu;