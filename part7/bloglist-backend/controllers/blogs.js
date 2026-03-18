const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const CustomError = require('../utils/custom_error')
const { userExtractor } = require('../utils/middleware')
blogsRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 })
  response.json(blogs)
})
blogsRouter.get('/:id', async (request, response) => {
  const id = request.params.id
  const blogs = await Blog.findById(id).populate('user', {
    username: 1,
    name: 1,
  })
  response.json(blogs)
})

blogsRouter.post('/', userExtractor, async (request, response) => {
  let user = request.user
  const blog = new Blog({
    ...request.body,
    user: user.id,
  })
  // save the blog
  const savedblog = await blog.save()
  await savedblog.populate('user', { username: 1, name: 1 })
  // then update the user
  user.blogs = user.blogs.concat(savedblog._id)
  await user.save()
  response.status(201).json(savedblog)
})

blogsRouter.delete('/:id', userExtractor, async (request, response) => {
  let blog = await Blog.findById(request.params.id)

  if (
    blog &&
    (!request.user || request.user._id.toString() !== blog.user.toString())
  ) {
    throw CustomError.Authentication('unauthorized access')
  }

  await Blog.findByIdAndDelete(request.params.id)
  response.status(204).end()
})

blogsRouter.put('/:id', userExtractor, async (request, response) => {
  const id = request.params.id
  const receivedBlog = request.body
  const updatedBlog = await Blog.findById(id)
  if (!updatedBlog) {
    return response.status(404).end()
  }
  // needed so that we can run .save
  updatedBlog.title = receivedBlog.title
  updatedBlog.author = receivedBlog.author
  updatedBlog.url = receivedBlog.url
  updatedBlog.likes = receivedBlog.likes
  updatedBlog.user = receivedBlog.user
  updatedBlog.comments = receivedBlog.comments
  await updatedBlog.save()
  await updatedBlog.populate('user', { name: 1, username: 1 })
  response.json(updatedBlog)
})

blogsRouter.get('/:id/comments', async (request, response) => {
  const id = request.params.id
  const blog = await Blog.findById(id).populate('user', {
    username: 1,
    name: 1,
  })
  response.json(blog.comments)
})

blogsRouter.post('/:id/comments', async (request, response) => {
  const comment = request.body.comment
  const id = request.params.id
  const blog = await Blog.findById(id)
  blog.comments.push(comment)
  const savedBlog = await blog.save()
  response.json(savedBlog)
})

module.exports = blogsRouter
