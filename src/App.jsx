import React from 'react';
import {Router, Routes, Route } from 'react-router-dom';
import {useEffect} from "react";
import Home from './assets/Home.jsx';

function App() {
  
  return (
    <>

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      
    </>
  );
}

export default App;
