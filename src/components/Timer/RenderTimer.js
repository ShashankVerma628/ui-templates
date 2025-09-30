import React from 'react'
import Timer1 from './Timer1'

const RenderTimer = ({
    type = "type_1",
    data,
    ...props
}) => {
  return (
    <>
    {type === "type_1" && 
    <Timer1 type={type} data={data} props={props} />}
    </>
  )
}

export default RenderTimer