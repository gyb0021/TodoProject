import { useState } from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Navbar from './globals/Navbar'
import CreateToDo from './pages/CreateTodo'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import SingleTodo from './pages/SingleTodo'
import ProtectedRoutes from './ProtectedRoutes'

function App() {

  return (
    <>
    <BrowserRouter>
        <Navbar />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/createTodo' element={<ProtectedRoutes><CreateToDo/></ProtectedRoutes>} />
        {/* single pages */}
         <Route path='/singleTodo/:id' element={<ProtectedRoutes><SingleTodo/></ProtectedRoutes>} />
        <Route path='/profile' element={<ProtectedRoutes><Profile/></ProtectedRoutes>} />
        <Route path='/editProfile/:id' element={<ProtectedRoutes><EditProfile/></ProtectedRoutes>} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
