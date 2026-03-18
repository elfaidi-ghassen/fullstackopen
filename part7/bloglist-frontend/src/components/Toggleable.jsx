import { useState } from 'react'
import styled from 'styled-components'
import Button from '../styles/Button'

const StyledButton = styled(Button)`
  border: 1px solid #ddd;
  background-color: #ddd;
  font-weight: normal;
  color: #4d4d4d;
  padding: 4px 12px;
`
const CancelButton = styled(Button)`
  border: none;
  color: #454545;
  background-color: white;
  font-weight: normal;
  margin-top: 5px;
  text-decoration: underline;
  padding-left: 0;
`

const Toggleable = (props) => {
  let [visible, setVisible] = useState(false)
  let showWhenVisible = { display: visible ? '' : 'none' }
  let hideWhenVisible = { display: visible ? 'none' : '' }
  return (
    <>
      <div style={showWhenVisible}>{props.children}</div>
      <StyledButton
        style={hideWhenVisible}
        onClick={() => setVisible(!visible)}
      >
        {props.button1Label}
      </StyledButton>
      <CancelButton
        style={showWhenVisible}
        onClick={() => setVisible(!visible)}
      >
        cancel
      </CancelButton>
    </>
  )
}

export default Toggleable
