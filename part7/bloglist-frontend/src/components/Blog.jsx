import styled from 'styled-components'
import CommentForm from './CommentForm'
import Button from '../styles/Button'

const H2 = styled.h2`
  margin-bottom: 5px;
  color: #343543;
`
const H3 = styled.h3`
  margin-bottom: 5px;
  color: #343543;
`
const StyledButton = styled(Button)`
  border: 1px solid #ddd;
  color: #4d4d4d;
  background-color: #ddd;
  font-weight: normal;
  margin-top: 8px;
  padding: 0px 12px;
  margin-left: 10px;
`

const Comment = styled.li`
  list-style: none;
  background-color: #efefef;
  border: 1px solid #ddd;
  padding: 10px 30px;
  border-radius: 6px;
  width: fit-content;
  margin-bottom: 6px;
`
const Commments = styled.ul`
  padding: 0;
`

const Blog = ({ blog, onLike }) => {
  return (
    <div className="blog">
      <H2>{blog.title}</H2>
      <div>
        <em>added by {blog.user.name}</em>
      </div>
      <div>
        <a href={blog.url} target="_blank">
          {blog.url}
        </a>
      </div>
      <div className="blog-likes">
        <span>
          likes: <b>{blog.likes}</b>
        </span>
        <StyledButton onClick={onLike}>like</StyledButton>
      </div>
      <H3>Comments</H3>
      <CommentForm />
      <Commments>
        {blog.comments.map((comment) => (
          <Comment key={comment}>{comment}</Comment>
        ))}
      </Commments>
    </div>
  )
}

export default Blog
