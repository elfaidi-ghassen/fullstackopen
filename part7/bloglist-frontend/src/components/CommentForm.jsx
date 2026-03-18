import { useDispatch, useSelector } from 'react-redux'
import useField from '../hooks/useField'
import { addComment } from '../reducers/viewedBlogReducer'
import styled from 'styled-components'
import Button from '../styles/Button'

const H2 = styled.h2`
  margin-bottom: 5px;
  color: #343543;
`
const StyledButton = styled(Button)`
  border: 1px solid #ddd;
  color: #4d4d4d;
  background-color: #ddd;
  font-weight: normal;
  margin-top: 8px;
  padding: 4px 12px;
  margin-left: 0px;
`
const TextInput = styled.input`
  display: block;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 6px 8px;
  width: 60%;
  margin-bottom: 4px;
  font: inherit;
`

const CommentForm = () => {
  const blog = useSelector((state) => state.viewedBlog)
  const comment = useField('text')
  const dispatch = useDispatch()
  return (
    <form onSubmit={handleSubmit}>
      <TextInput {...comment.options} />
      <StyledButton type="submit">Comment</StyledButton>
    </form>
  )
  function handleSubmit(event) {
    event.preventDefault()
    dispatch(addComment(blog, comment.options.value))
    comment.clear()
  }
}

export default CommentForm
