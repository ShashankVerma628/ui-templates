import React from 'react'
import styles from "./icons.module.css"
import CloseIcon from './CloseIcon'

const RenderIcon = ({
    type,
    size,
    color,
    customStyles,
    classNames,
}) => {
  return (
   <>
   {type === "close_icon" && <CloseIcon size={size} color={color} customstyles={customStyles} styles={styles} classNames={classNames} />}
   </>
  )
}

export default RenderIcon