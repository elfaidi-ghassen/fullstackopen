import { useDispatch } from 'react-redux'
import { createNewBlog } from '../reducers/blogsReducer'
import useField from '../hooks/useField'
import styled from 'styled-components'
import Button from '../styles/Button'

const CreateButton = styled(Button)`
  border: 1px solid #ddd;
  color: #4d4d4d;
  background-color: #ddd;
  font-weight: normal;
  margin-top: 8px;
  padding: 4px 12px;
`

const Form = styled.form`
  background-color: #eee;
  padding: 20px;
  border-radius: 6px;
  width: 60%;
  border-bottom: 4px solid #ddd;
`
const InputLine = styled.div``

const TextInput = styled.input`
  display: block;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 6px 8px;
  width: 60%;
  margin-bottom: 4px;
  font: inherit;
`

const Label = styled.label`
  font-weight: 500;
`
const CreateNewForm = () => {
  const blogTitle = useField('text')
  const blogAuthor = useField('text')
  const blogUrl = useField('text')
  const dispatch = useDispatch()
  return (
    <Form onSubmit={createBlogHandler}>
      <InputLine>
        <Label>
          Title
          <TextInput {...blogTitle.options} />
        </Label>
      </InputLine>
      <InputLine>
        <Label>
          Author
          <TextInput {...blogAuthor.options} />
        </Label>
      </InputLine>
      <InputLine>
        <Label>
          URL
          <TextInput {...blogUrl.options} />
        </Label>
      </InputLine>
      <CreateButton type="submit">Create</CreateButton>
    </Form>
  )
  async function createBlogHandler(event) {
    event.preventDefault()
    const blog = {
      title: blogTitle.options.value,
      author: blogAuthor.options.value,
      url: blogUrl.options.value,
    }
    dispatch(createNewBlog(blog))
    clearCreateBlogForm()
  }
  function clearCreateBlogForm() {
    blogTitle.clear()
    blogAuthor.clear()
    blogUrl.clear()
  }
}

export default CreateNewForm
