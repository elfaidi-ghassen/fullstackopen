const _ = require('lodash')
const dummy = (blogs) => 1

const totalLikes = (blogs) => {
  return blogs
    .map(blog => blog.likes)
    .filter(likeCount => likeCount !== undefined)
    .reduce((acc, curr) => acc + curr, 0)
}

const favoriteBlog = (blogs) => {
  if (blogs.length === 0)
    return null
  return [...blogs].sort(sortByLikesDesc)[0]
}

const sortByLikesDesc = (a, b) => {
  return b.likes - a.likes
}

const mostBlogs = (blogs) => {
  if (!blogs.length) {
    return null
  }
  const groupedBlogs = _.groupBy(blogs, blog => blog.author)
  const pairs = _.toPairs(groupedBlogs)
  const maxPair = _.maxBy(pairs, ([key, value]) => value.length)
  return {
    author: maxPair[0],
    blogs: maxPair[1].length
  }
}

const mostLikes = (blogs) => {
  if (!blogs.length) {
    return null
  }
  const groupedBlogs = _.groupBy(blogs, blog => blog.author)
  const pairs = _.toPairs(groupedBlogs)
  const maxPair = _.maxBy(pairs, sumLikes)

  return {
    author: maxPair[0],
    likes: sumLikes(maxPair)
  }

  function sumLikes([, blogs]) {
    return _.reduce(blogs, (acc, blog) => acc + blog.likes, 0)
  }
}


module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}