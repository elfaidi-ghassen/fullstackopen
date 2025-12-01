const { test, after, beforeEach, describe } = require('node:test')
const supertest = require('supertest')
const mongoose = require('mongoose')
const Blog = require('../models/blog')
const app = require('../app')
const assert = require('assert')
const helper = require('./test_helper')
const User = require('../models/user')

// supertes(app) evaluates to the so-called superagent object
// this object abstracts away all the details about port number
// and provide nice functions like the expect function
const api = supertest(app)

describe('when there are a few blog posts', () => {
  beforeEach(async () => {
    await Blog.deleteMany({})
    await User.deleteMany({})
    let usersPromises = []
    for (let user of helper.initialUsers) {
      let userPromise = api
        .post('/api/users')
        .send(user)
      usersPromises.push(userPromise)
    }
    let users = await Promise.all(usersPromises)
    let authUser = users[0].body
    let blogsToAdd = helper.initialBlogs.map(function (blog) {
      return {...blog, user: authUser.id}
    })
    await helper.saveListOf(Blog, blogsToAdd)
  })

  test('that blog posts are returned as JSON', async () => {
    await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)
  })
  test('that all blog posts are returned', async () => {
    const response = await api.get('/api/blogs')
    assert.strictEqual(helper.initialBlogs.length, response.body.length)
  })
  test('that the id property exists', async () => {
    const blogs = await helper.blogsInDb()
    assert(blogs[0].id !== undefined)
  })
  describe('adding of a new note', () => {
    test('succeeds when the note is new', async () => {
      let user = helper.initialUsers[0]
      let response =
          await helper.loginRequest(api, user.username, user.password).expect(200)

      let validToken = response.body.token
      await api
        .post('/api/blogs')
        .send(helper.blogExamples.newBlog)
        .set('Authorization', `Bearer ${validToken}`)
        .expect(201)
        .expect('Content-Type', /application\/json/)
      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)
      const titles = blogsAtEnd.map(blog => blog.title)
      assert(titles.includes(helper.blogExamples.newBlog.title))
    })

    test('fails when the token is missing', async () => {
      let blogsAtStart = await helper.blogsInDb()
      await api
        .post('/api/blogs')
        .send(helper.blogExamples.newBlog)
        .expect(401)
      let blogsAtEnd = await helper.blogsInDb()
      assert(blogsAtStart.length === blogsAtEnd.length)
    })
    test('fails when the token is invalid', async () => {
      let blogsAtStart = await helper.blogsInDb()
      await api
        .post('/api/blogs')
        .set('Authorization', 'Bearer INVALID')
        .send(helper.blogExamples.newBlog)
        .expect(401)
      let blogsAtEnd = await helper.blogsInDb()
      assert(blogsAtStart.length === blogsAtEnd.length)
    })

    describe('when the likes property is missing', () => {
      test('it defaults to 0', async () => {
        let user = helper.initialUsers[0]
        let response =
          await helper.loginRequest(api, user.username, user.password).expect(200)
        let validToken = response.body.token

        const newBlog = await api
          .post('/api/blogs')
          .set('Authorization', `Bearer ${validToken}`)
          .send(helper.blogExamples.missingLikes)
          .expect(201)
          .expect('Content-Type', /application\/json/)
        assert.strictEqual(newBlog.body.likes, 0)
      })
    })
    test('fails when title is missing', async () => {
      const blogsAtStart = await helper.blogsInDb()
      let user = helper.initialUsers[0]
      let response =
          await helper.loginRequest(api, user.username, user.password).expect(200)

      let validToken = response.body.token
      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${validToken}`)
        .send(helper.blogExamples.missingTitle)
        .expect(400)
      const blogsAtEnd = await helper.blogsInDb()
      assert(blogsAtStart.length == blogsAtEnd.length)
    })
    test('fails when author is missing', async () => {
      const blogsAtStart = await helper.blogsInDb()
      let user = helper.initialUsers[0]
      let response =
          await helper.loginRequest(api, user.username, user.password).expect(200)
      let validToken = response.body.token
      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${validToken}`)
        .send(helper.blogExamples.missingAuthor)
        .expect(400)
      const blogsAtEnd = await helper.blogsInDb()
      assert(blogsAtStart.length == blogsAtEnd.length)
    })



  })
  describe('deletion of a note', () => {
    test('succeeds with status code 204 if id is valid', async () => {
      let user = helper.initialUsers[0]
      let response =
        await helper.loginRequest(api, user.username, user.password).expect(200)
      let validToken = response.body.token
      const blogsAtStart = await helper.blogsInDb()
      const blogToDelete = blogsAtStart[0]
      await api
        .delete(`/api/blogs/${blogToDelete.id}`)
        .set('Authorization', `Bearer ${validToken}`)
        .expect(204)
      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length - 1)
    })
    test('fails if the wrong user tries to delete', async () => {
      let user = helper.initialUsers[1]
      let response =
        await helper.loginRequest(api, user.username, user.password).expect(200)
      let invalidToken = response.body.token
      const blogsAtStart = await helper.blogsInDb()
      const blogToDelete = blogsAtStart[0]
      await api
        .delete(`/api/blogs/${blogToDelete.id}`)
        .set('Authorization', `Bearer ${invalidToken}`)
        .expect(401)
      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
    })
  })
  describe('update of a note', () => {
    test('succeeds with with a valid id', async () => {
      const blogsAtStart = await helper.blogsInDb()
      const initialBlog = blogsAtStart[0]
      let updatedBlog = {...initialBlog, likes: initialBlog.likes + 1}
      updatedBlog = {...updatedBlog, title: 'Why you should drink tea while coding'}
      await api
        .put(`/api/blogs/${initialBlog.id}`)
        .set('Content-Type', 'application/json')
        .send(JSON.stringify(updatedBlog))
        .expect(200)
      const blogAtEnd = await Blog.findById(initialBlog.id)
      assert.strictEqual(blogAtEnd.likes, updatedBlog.likes)
      assert.strictEqual(blogAtEnd.title, updatedBlog.title)
    })
  })
})





after(() => {
  // .close() evaluates to a promise, that will get fulfilled at some point
  // it's not necessary to use async/await
  mongoose.connection.close()
})