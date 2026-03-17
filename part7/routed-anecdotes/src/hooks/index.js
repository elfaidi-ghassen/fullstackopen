import { useState } from "react";

export const useField = (type) => {
  const [value, setValue] = useState('')
  const onChange = ({target}) => {
    setValue(target.value)
  }
  const reset = () => {
    setValue('')
  }
  const fieldArgs = () => {
    return {type, value, onChange}
  }
  return {
    type,
    value,
    onChange,
    reset,
    fieldArgs
  }
}
