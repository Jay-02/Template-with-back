import React from 'react'

export default function CTAButton({children}) {
  return (
    <button className='bg-blue-500 px-7 py-2 rounded-lg text-white cursor-pointer hover:text-blue-500 hover:bg-white hover:duration-300 hover:outline hover:outline-blue-500'>
        {children}
    </button>
  )
}
