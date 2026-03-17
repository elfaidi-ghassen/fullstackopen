import ShowHide from './ShowHide'
import ToHide from './ToHide'
import ToShow from './ToShow'

const Blog = ({ blog, displayRemoveButton, handleDeleteOf, likeBlog }) => {
  return (
    <div className='blog'>
      <ShowHide buttonToShowText="view" buttonToHideText="hide">
        <ToShow>
          <span className='blog-heading'>{blog.title} {blog.author}</span>
        </ToShow>
        <ToHide>
          <div className='blog-content'>
            <div className='blog-likes'>
              <span>likes {blog.likes}</span>
              <button
                onClick={() => likeBlog(blog)}
              >like</button>
            </div>
            <div className='blog-url'>{blog.url}</div>
            <div>{blog?.user?.name}</div>

            {
              (displayRemoveButton) &&
            (
              <div>
                <button
                  type="button"
                  onClick={() => handleDeleteOf(blog)}>
                remove
                </button>
              </div>
            )
            }

          </div>
        </ToHide>
      </ShowHide>
    </div>
  )
}

export default Blog