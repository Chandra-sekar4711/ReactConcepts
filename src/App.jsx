import { useState } from 'react'
import './App.css'
import Home from './Pages/Home';
import {BrowserRouter,Routes,Route} from 'react-router-dom' 
import {Mark} from './Pages/Mark'
import {LoginPage} from './Pages/LoginPage'
import {Profile} from './Pages/Profile'
import { UserProvider } from "./Context/UserContext";

function App() {
  return(
    <>
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage/>}></Route>
          <Route path="/Home" element={<Home/>}></Route>
          <Route path="/Mark" element={<Mark/>}></Route>
          <Route path="/Profile/:markid" element={<Profile/>}></Route>
        </Routes>
    </BrowserRouter>
    </UserProvider>
    
       
    </>
  
  )
}

export default App
