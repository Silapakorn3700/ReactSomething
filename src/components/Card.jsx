import React from 'react'

const Card = () => {
    return (
        <>
            <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4'>

                <div className='rounded-md overflow-hidden shadow-lg bg-white'>
                 <img className='w-full h-60 object-cover' src="src/imgs/DMC5.png" alt="" />
                    <div className='px-6 py-4'>
                     <h2 className='font-bold text-xl mb-2'>Devil May Cry 5</h2>
                        <p className='text-gray-700 text-base'>Amout : 19</p>
                    </div>
                    <div className='px-6 py-4 flex items-center justify-between'>
                        <a href="" className='text-black-500 hover:text-black'>Price : 479 Bath</a>
                    </div>
                </div>

                <div className='rounded-md overflow-hidden shadow-lg bg-white'>
                 <img className='w-full h-60 object-cover' src="src/imgs/DR4.jpg" alt="" />
                    <div className='px-6 py-4'>
                     <h2 className='font-bold text-xl mb-2'>DEAD RISING 4</h2>
                        <p className='text-gray-700 text-base'>Amout : 127</p>
                    </div>
                    <div className='px-6 py-4 flex items-center justify-between'>
                        <a href="" className='text-black-500 hover:text-black'>Price : 239 Bath</a>
                    </div>
                </div>

                <div className='rounded-md overflow-hidden shadow-lg bg-white'>
                 <img className='w-full h-60 object-cover' src="src/imgs/MHW.jpg" alt="" />
                    <div className='px-6 py-4'>
                     <h2 className='font-bold text-xl mb-2'>Monster Hunter Wild</h2>
                        <p className='text-gray-700 text-base'>Amout : 0</p>
                    </div>
                    <div className='px-6 py-4 flex items-center justify-between'>
                        <a href="" className='text-black-500 hover:text-black'>Price : 1,299 Bath</a>
                    </div>
                </div>

                <div className='rounded-md overflow-hidden shadow-lg bg-white'>
                 <img className='w-full h-60 object-cover' src="src/imgs/SF6.jpg" alt="" />
                    <div className='px-6 py-4'>
                     <h2 className='font-bold text-xl mb-2'>Street Figther 6</h2>
                        <p className='text-gray-700 text-base'>Amout : 3</p>
                    </div>
                    <div className='px-6 py-4 flex items-center justify-between'>
                        <a href="" className='text-black-500 hover:text-black'>Price : 1,799 Bath</a>
                    </div>
                </div>


            
                

                
                
                
            </div>
        </>
    )
}

export default Card