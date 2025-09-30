import React from 'react'

const CloseIcon = ({size = 30, color = "white", classNames = "", customStyles, styles = {}}) => {
  return (
    <div style={{
        fontSize: size,
        color: color,
        width: size,
        height: size,
        maxWidth: size,
        maxHeight: size,
        ...styles,
        ...customStyles,
    }}
    className={`${styles.close_icon} ${classNames}`}>+</div>
  )
}

export default CloseIcon