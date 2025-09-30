import React from 'react'
import styles from "../../styles/buttons.module.css"
import PrimaryButton from './PrimaryButton'

const RenderButton = ({
  type = "primary",
  onClick, 
  text,
  customStyles,
}) => {
  return (
   <>
   {type === "primary" && 
   <PrimaryButton text={text} customStyles={customStyles} styles={styles} onClick={onClick} />
  }
   </>
  )
}

export default RenderButton