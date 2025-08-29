import React, { useState } from 'react';
import Home from './components/LandingPage/Home';
import LoadParent from './components/Loading/LoadParent';
import 'remixicon/fonts/remixicon.css'
import MenuPage from './components/Menu/MenuPage';

const App = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className='h-screen overflow-hidden'>
      <MenuPage menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
      <LoadParent />
      <Home menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
    </div>
  );
}

export default App;