import { useState } from 'react'

function onChangeHandlerTo(setState) {
  return ({ target }) => setState(target.value)
}

const CreateNewForm = ({ addBlog }) => {
  const [blogTitle, setBlogTitle] = useState('')
  const [blogAuthor, setBlogAuthor] = useState('')
  const [blogUrl, setBlogUrl] = useState('')

  return (
    <form onSubmit={createBlogHandler}>
      <div>
        <label>
          title
          <input
            type='text'
            value={blogTitle}
            onChange={onChangeHandlerTo(setBlogTitle)}
          />
        </label>
      </div>
      <div>
        <label>
          author
          <input
            type='text'
            value={blogAuthor}
            onChange={onChangeHandlerTo(setBlogAuthor)}
          />
        </label>
      </div>
      <div>
        <label>
          url
          <input
            type='text'
            value={blogUrl}
            onChange={onChangeHandlerTo(setBlogUrl)}
          />
        </label>
      </div>
      <button type='submit'>
        create
      </button>
    </form>
  )
  async function createBlogHandler(event) {
    event.preventDefault()
    addBlog({ title: blogTitle, author: blogAuthor, url: blogUrl })
    clearCreateBlogForm()
  }
  function clearCreateBlogForm() {
    setBlogTitle('')
    setBlogAuthor('')
    setBlogUrl('')
  }
}

export default CreateNewForm