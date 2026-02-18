const Blog = require('../models/blog')
const User = require('../models/user')

const blogExamples = {
  missingLikes: {
    title: 'Closures in Javascript',
    author: 'JsDev',
    url: 'post.com',
  },
  missingTitle: {
    author: 'JsDev',
    url: 'post.com',
    likes: 10
  },
  missingAuthor: {
    title: 'Closures in Javascript',
    url: 'post.com',
    likes: 10
  },
  newBlog:  {
    title: 'Javascript: A Love Story',
    author: 'JsDev',
    url: 'post.com',
    likes: 30
  }
}


const initialBlogs = [
  {
    title: 'History of Javascript',
    author: 'JsDev',
    url: 'post.com',
    likes: 5,
  },
  {
    title: 'Future of Javascript',
    author: 'JsDev',
    url: 'post.com',
    likes: 29
  }
]
const initialUsers = [
  {
    username: 'gh12',
    passwordHash: '1234',
    name: 'ghassen'
  },
  {
    username: 'alpha12',
    passwordHash: '123456',
    name: 'alfred'
  }
]



// saveBlogs(arr of objects) => promise
// produces a promise that gets fullfilled once all blogs are saved
// NOTE: it stores blogs simultaneously, do not use if order matters
// function saveBlogs(blogs) {
//   const promiseArray = blogs
//     .map(blogObj => Blog(blogObj))
//     .map(blog => blog.save())
//   return Promise.all(promiseArray)
// }

function saveListOf(Model, arr) {
  const promiseArray = arr
    .map(obj => Model(obj))
    .map(dbObj => dbObj.save())
  return Promise.all(promiseArray)
}

async function blogsInDb() {
  const blogs = await Blog.find({})
  return blogs.map(blog => blog.toJSON())
}
async function usersInDb() {
  const users = await User.find({})
  return users.map(user => user.toJSON())
}

function loginRequest(api, username, password) {
  return api
    .post('/api/login')
    .send({username, password})
    .expect(200)
}

module.exports = {
  initialBlogs,
  blogExamples,
  blogsInDb,
  saveListOf,
  initialUsers,
  usersInDb,
  loginRequest
}