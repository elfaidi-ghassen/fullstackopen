import { useState } from 'react'

const useField = (type) => {
  const [value, setValue] = useState('')

  const onChange = ({ target }) => {
    setValue(target.value)
  }
  const clear = () => {
    setValue('')
  }

  return {
    options: {
      type,
      value,
      onChange,
    },
    clear,
  }
}

export default useField
