import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const StyledLink = styled(Link)``
const ListItem = styled.li`
  list-style: none;
  &:hover {
    text-decoration: underline;
  }
`
const List = styled.ul`
  padding: 0;
`

const BlogList = () => {
  const blogs = useSelector((state) => state.blogs)

  return (
    <List>
      {blogs.map((blog) => (
        <ListItem key={blog.id}>
          <StyledLink to={`/blogs/${blog.id}`}>{blog.title}</StyledLink>
        </ListItem>
      ))}
    </List>
  )
}

export default BlogList
