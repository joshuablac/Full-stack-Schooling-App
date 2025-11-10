import React from 'react'

const subjectList = ({show}) => {
  return (
    <div className={`w-screen justify-start overflow-hidden absolute bg-black/40 z-50 transition-all ease-in duration-400  ${
          show ? ' h-[122%]' : 'h-0'
        }`}>
      
    </div>
  )
}

export default subjectList
