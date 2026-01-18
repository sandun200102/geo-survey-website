import React from 'react'
import NavBar from '../components/NavBar';
import Map from '../components/Map';

function Projects() {
  return (
    /* h-screen and overflow-hidden prevent the whole page from scrolling */
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-transparent">
      <NavBar />
      <div className="flex-grow relative">
        <Map />
      </div>
    </div>
  )
}

export default Projects