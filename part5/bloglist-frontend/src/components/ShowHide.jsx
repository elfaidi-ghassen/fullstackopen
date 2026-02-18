import React, { useState } from 'react'
import ToShow from './ToShow'
import ToHide from './ToHide'

const ShowHide = (props) => {
  let [visible, setVisible] = useState(false)
  const childArray = React.Children.toArray(props.children)
  const childToShow = childArray.find(child => child.type === ToShow)
  const childToHide = childArray.find(child => child.type === ToHide)
  const style = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  return (
    <div style={style}>
      {childToShow}
      <button
        type="button"
        onClick={() => setVisible(!visible)}>
        {buttonText()}
      </button>
      {visible && childToHide}
    </div>
  )
  function buttonText() {
    return visible ? props.buttonToHideText : props.buttonToShowText
  }
}

export default ShowHide