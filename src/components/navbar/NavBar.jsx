import React from 'react';
import Logo from './Logo';
import Menu from './Menu';

const NavBar = (props) => {
  return (
    <div className='flex w-full justify-between items-start px-7 py-6'>
      <Logo />
      <Menu menuOpen={props.menuOpen} setMenuOpen={props.setMenuOpen}/>
    </div>
  );
}

export default NavBar;