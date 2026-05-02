import React, { useState } from 'react'

export default function NewCounterApp() {
    const [count, setCount] = useState(0);

    const Increment = () =>{
        setCount(count + 1);
    };
       const Reset = () =>{
        setCount(0);
    };
       const Decrement = () =>{
        setCount(count - 1);
    };

  return (
    <div className='flex items-center justify-center min-h-screen bg-red-200'>

        <div className='bg-lime-100 shadow-xl rounded-2xl p-8 w-80'>
            <p className='text-2xl font-bold text-gray-700 flex items-center justify-center'>Counter App</p>
            <p className='flex items-center justify-center text-3xl font-semibold'>{count}</p>

            {count == 5 && (
                <p className='flex text-center justify-center'>Max limit!</p>
            )}
             {count == -5 && (
                <p className='flex text-center justify-center'>Min limit!</p>
            )}

            <div className='flex justify-between gap-3'>
                <button 
                className=' bg-lime-600 hover:bg-lime-700 flex-1 py-2 px-2 rounded-lg text-black transition shadow-xl' 
                onClick={Increment}
                disabled={count == 5}
                >
                    Increment
                </button>

                <button className=' bg-red-200 hover:bg-red-400 flex-1 py-2 px-2 rounded-lg text-black transition shadow-xl'onClick={Reset}>Reset</button>

                <button 
                className=' bg-red-500 hover:bg-red-700 flex-1 py-2 px-2 rounded-lg text-black transition shadow-xl'
                onClick={Decrement}
                disabled={count == -5}
                >
                    Decrement
                </button>
            </div>
            
        </div>
      
    </div>
  )
}
