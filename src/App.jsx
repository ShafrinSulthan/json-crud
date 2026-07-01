import { useState } from 'react'

import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewPage from './components/ViewPage'
import AddBook from './components/AddBook'
import EditBook from './components/EditBook'

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<ViewPage/>}/>
      <Route path='/add-book' element={<AddBook/>}/>
      <Route path='/edit/:id' element={<EditBook/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
