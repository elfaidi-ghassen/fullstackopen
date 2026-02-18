import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'
import { expect, vi } from 'vitest'

const blog = {
  title: 'How to learn well',
  author: 'Dave',
  url: 'blog.dave.somewhere',
  likes: 129,
  user: {
    username: 'gha',
    name: 'gha'
  }
}

test('that <Blog/> component does only display title and author by default', () => {
  const onDelete = vi.fn()
  const onLike = vi.fn()
  const { container } = render(
    <Blog
      blog={blog}
      displayRemoveButton={true}
      handleDeleteOf={onDelete}
      likeBlog={onLike}
    />
  )
  const blogHeading = container.querySelector('.blog-heading')
  expect(blogHeading).not.toBeNull()
  expect(blogHeading).toBeVisible()
  expect(blogHeading).toHaveTextContent(`${blog.title} ${blog.author}`)

  const blogContent = container.querySelector('.blog-content') // Element | Null
  expect(blogContent).toBeNull()
})


test('that <Blog/> component\'s URL and likes are visible when the button is clicked', async () => {
  const onDelete = vi.fn()
  const onLike = vi.fn()
  const user = userEvent.setup()

  const { container } = render(
    <Blog
      blog={blog}
      displayRemoveButton={true}
      handleDeleteOf={onDelete}
      likeBlog={onLike}
    />
  )

  const viewButton = screen.getByText('view')
  await user.click(viewButton)
  const blogUrl = container.querySelector('.blog-url')
  const blogLikes = container.querySelector('.blog-likes span')
  expect(blogUrl).toHaveTextContent(blog.url)
  expect(blogLikes).toHaveTextContent(`likes ${blog.likes}`)
})


test('that clicking like button twice triggers the handler twice', async () => {
  const onDelete = vi.fn()
  const onLike = vi.fn()
  const user = userEvent.setup()
  render(
    <Blog
      blog={blog}
      displayRemoveButton={true}
      handleDeleteOf={onDelete}
      likeBlog={onLike}
    />
  )
  const viewButton = screen.getByText('view')
  await user.click(viewButton)
  const likeButton = screen.getByText('like')
  await user.click(likeButton)
  await user.click(likeButton)
  expect(onLike.mock.calls).toHaveLength(2)
})