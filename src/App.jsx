import React from 'react';
import HomePage from './pages/HomePage';
import {Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import CollectionPage from './pages/CollectionPage';
import { ToastContainer } from 'react-toastify';


function App() {

  
 
  return (    
    <div className= ' min-h-screen  w-full bg-gray-950  text-white pb-10'>
      <Navbar/>
      <Routes>
      <Route path='/' element={<HomePage/>}></Route>
      <Route path='/collection' element={<CollectionPage/>}></Route>
      </Routes>

      <ToastContainer/>
      
    </div>    
  )
}

export default App
