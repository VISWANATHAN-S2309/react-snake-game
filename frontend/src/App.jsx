import { useState } from 'react'
import Snakegame from './Snakegame'
import Home from './Home';
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom';

function App() {
 

  return (
    <>
      <BrowserRouter>
       <Routes>
         <Route path="/" element={< Home/>}></Route>
         <Route path="/game" element={<Snakegame/>}></Route>
       </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
