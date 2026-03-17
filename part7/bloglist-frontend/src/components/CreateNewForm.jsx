import { useDispatch } from 'react-redux'
import { createNewBlog } from '../reducers/blogsReducer'
import useField from '../hooks/useField'

const CreateNewForm = () => {
  const blogTitle = useField('text')
  const blogAuthor = useField('text')
  const blogUrl = useField('text')
  const dispatch = useDispatch()
  return (
    <form onSubmit={createBlogHandler}>
      <div>
        <label>
          title
          <input {...blogTitle.options} />
        </label>
      </div>
      <div>
        <label>
          author
          <input {...blogAuthor.options} />
        </label>
      </div>
      <div>
        <label>
          url
          <input {...blogUrl.options} />
        </label>
      </div>
      <button type="submit">create</button>
    </form>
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
