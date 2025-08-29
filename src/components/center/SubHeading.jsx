import React from 'react';

const SubHeading = () => {
  return (

    <div className='flex justify-between items-center uppercase'>
        <div className='flex gap-2 items-center'>
            <i className="ri-play-line px-4 py-3 border-2 rounded-full "></i>
            <h2>Play  <br/> the film</h2>
        </div>
        <div className='flex gap-20 font-[a4]'>
            <h3>Creator  <br/> curator</h3>
            <h3>New york <br/> los angeles</h3>
        </div>
    </div>
  );
}

export default SubHeading;