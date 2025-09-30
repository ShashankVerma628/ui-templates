import React from 'react'

const PrimaryButton = ({
  type,
  text,
  onClick,
  customStyles,
  classNames,
  styles,
}) => {
  return (
    <button
onClick={onClick}
type={type}
style={{
  ...styles,
  ...customStyles,
}}
className={`${styles.btn_container} ${styles.primary_btn} ${classNames}`}
    >
{text}
    </button>
  )
}

export default PrimaryButton