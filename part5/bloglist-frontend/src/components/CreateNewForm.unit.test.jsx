import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, vi } from 'vitest'
import CreateNewForm from './CreateNewForm'

const blogToAdd = {
  title: 'My favorite blog',
  author: 'Ali',
  url: 'blog.ali.somewhere',
}
test('the components calls the addBlog handler with correct argumets', async () => {
  const onAdd = vi.fn()
  const user = userEvent.setup()

  render(<CreateNewForm addBlog={onAdd}/>)

  const createButton = screen.getByText('create')
  const titleInput = screen.getByLabelText('title')
  const authorInput = screen.getByLabelText('author')
  const urlInput = screen.getByLabelText('url')

  await user.type(titleInput, blogToAdd.title)
  await user.type(authorInput, blogToAdd.author)
  await user.type(urlInput, blogToAdd.url)
  await user.click(createButton)

  const callArgs = onAdd.mock.calls[0]
  expect(callArgs[0].title).toEqual(blogToAdd.title)
  expect(callArgs[0].author).toEqual(blogToAdd.author)
  expect(callArgs[0].url).toEqual(blogToAdd.url)
})