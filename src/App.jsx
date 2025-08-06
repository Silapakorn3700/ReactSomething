import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css'
import Home from './pages/Home';
import Button from './components/Button';
import Header from './components/Header';
import Footer from './components/Footer';
import NotFound from './pages/NotFound';
import Products from './pages/Products';
import About from './pages/About';

const App = () => {
  return (
    <>
      <Router>
        <div className='flex flex-col min-h-screen'>
          <Header/>
          
          <main className='flex-grow'>
          <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/Products' element={<Products/>} />
            <Route path='/About' element={<About/>}/>
            <Route path='/NotFound' element={<NotFound/>}/>
          </Routes>
          </main>
          <Footer/>
        </div> 
      </Router>

    </>
  )
}

export default App