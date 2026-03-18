import Toggleable from '../components/Toggleable'
import CreateNewForm from '../components/CreateNewForm'
import BlogList from '../components/BlogList'

const BlogsView = () => {
  return (
    <div>
      <h2>Blogs</h2>
      <Toggleable button1Label="create new blog">
        <h3>Create a new blog</h3>
        <CreateNewForm />
      </Toggleable>
      <BlogList />
    </div>
  )
}

export default BlogsView
