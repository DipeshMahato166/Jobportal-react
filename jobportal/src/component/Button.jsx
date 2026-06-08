import React from 'react'

const Button = ({props}) => {
  return (
    <>
    <button className={`${props.bg} ${props.textcolor}  cursor-pointer rounded-xl p-2 w-30 `}>
    {props.name}
    {/* LOG IN */}
    </button>
    </>
  )
}

export default Button