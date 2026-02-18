const { test, after, beforeEach, describe } = require('node:test')
const supertest = require('supertest')
const mongoose = require('mongoose')
const User = require('../models/user')
const app = require('../app')
const assert = require('assert')
const helper = require('./test_helper')

const api = supertest(app)

describe('when there are a few users', () => {
  beforeEach(async() => {
    await User.deleteMany({})
    const users = helper.initialUsers
    await helper.saveListOf(User, users)
  })
  describe('adding of new user', () => {
    const newUser = {
      username: 'somebodyNew',
      name: 'Sam Mirai',
      password: '1234'
    }
    const shortUsernameUser = {
      username: 'xy',
      name: 'Sam Mirai',
      password: '1234'
    }
    const shortPasswordUser = {
      username: 'somebodyNew',
      name: 'Sam Mirai',
      password: 'xy'
    }
    const alreadyExistsUser = {
      username: 'gh12',
      name: 'MiMi',
      password: 'xyz1234'
    }
    test('succeeds with correct data', async () => {
      await api
        .post('/api/users')
        .send(newUser)
        .expect(201)
        .expect('Content-Type', /application\/json/)
      const blogsAtEnd = await helper.usersInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialUsers.length + 1)
      const usernames = blogsAtEnd.map(user => user.username)
      assert(usernames.includes(newUser.username))
    })
    test('fails when username is too short', async() => {
      await api
        .post('/api/users')
        .send(shortUsernameUser)
        .expect(400)
        .expect('Content-Type', /application\/json/)
      const usersAtEnd = await helper.usersInDb()
      assert.strictEqual(usersAtEnd.length, helper.initialUsers.length)
    })
    test('fails when password is too short', async () => {
      await api
        .post('/api/users')
        .send(shortPasswordUser)
        .expect(400)
        .expect('Content-Type', /application\/json/)
      const usersAtEnd = await helper.usersInDb()
      assert.strictEqual(usersAtEnd.length, helper.initialUsers.length)
    })
    test('fails when the username already exists', async () => {
      await api
        .post('/api/users')
        .send(alreadyExistsUser)
        .expect(400)
        .expect('Content-Type', /application\/json/)
      const usersAtEnd = await helper.usersInDb()
      assert.strictEqual(usersAtEnd.length, helper.initialUsers.length)

    })
  })
})

after(() => {
  mongoose.connection.close()
})