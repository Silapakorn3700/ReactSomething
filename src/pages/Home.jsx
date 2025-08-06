import React from 'react'
import Button from '../components/Button'

const Home = () => {
  return (
    <div>
      <section
        className='h-screen bg-cover bg-center flex items-center justify-between text-white'
        style={{
          backgroundImage: 'url("https://cdn.promo.capcomusa.com/Games_Default_Banner_2023.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className='container mx-auto p-4'>
          <h2 className='text-5xl font-bold mb-4 text-white'>Welcome to CAPCOM Games</h2>
        </div>
      </section>
    </div>
  )
}


export default Home