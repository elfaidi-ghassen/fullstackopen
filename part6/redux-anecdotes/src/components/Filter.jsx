import { useDispatch } from 'react-redux'
import { setFilter } from '../reducers/filterReducer'

const Filter = () => {
  const dispatch = useDispatch()
  return (
    <div>
      <label>
        filter
        <input type='text' onChange={handleOnChange}/>
      </label>
    </div>
  )
  function handleOnChange({ target }) {
      dispatch(setFilter(target.value))
  }
}

export default Filter