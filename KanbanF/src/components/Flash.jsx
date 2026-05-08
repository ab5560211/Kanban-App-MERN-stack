import React from 'react'

const Flash = ({err}) => {
  return (
    <div className='absolute top-1 bg-white text-gray-900 rounded p-2 w-96 text-center left-1/2 -translate-x-1/2 -transform translate-y-1/2 text-sm'>
       <h3>{err}</h3>
    </div>
  )
}

export default Flash