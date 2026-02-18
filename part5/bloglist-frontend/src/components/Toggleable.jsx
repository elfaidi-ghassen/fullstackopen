import { useState } from 'react'

const Toggleable = (props) => {
  let [visible, setVisible] = useState(false)
  let showWhenVisible = { display: visible ? '' : 'none' }
  let hideWhenVisible = { display: visible ? 'none' : '' }
  return(
    <>
      <button
        style={hideWhenVisible}
        onClick={() => setVisible(!visible)}
      >
        {props.button1Label}
      </button>
      <div style={showWhenVisible}>
        {props.children}
      </div>
      <button
        style={showWhenVisible}
        onClick={() => setVisible(!visible)}
      >
          cancel
      </button>
    </>)
}

export default Toggleable