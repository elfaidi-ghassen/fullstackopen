const { describe, test } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helpers')
test('dummy returns one', () => {
  const blogs = []
  assert.strictEqual(listHelper.dummy(blogs), 1)
})

describe('total likes', () => {
  const listWithOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      likes: 5,
      __v: 0
    }]
  const listWithThreeBlogs = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      likes: 5,
      __v: 0
    },
    {
      _id: 'b54a676234d17f85a422aa71',
      title: 'How to own your own shadow',
      author: 'Jake',
      url: 'https://homepage.com',
      likes: 2,
      __v: 0
    },
    {
      _id: '676234d17f85a422aa71b54a',
      title: 'Why you should sin in the rain',
      author: 'Sam',
      url: 'https://homepages.com',
      likes: 23,
      __v: 0
    }]
  const listWithSomeMissingLikeBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      __v: 0
    },
    {
      _id: 'a71b54a676234d17f85a422a',
      title: 'Programmers are not gods',
      author: 'ThePatientProgrammer',
      url: 'https://homepages.cwi.nl',
      likes: 12,
      __v: 0
    }
  ]

  test('when the list is empty', () => {
    const result = listHelper.totalLikes([])
    assert.strictEqual(result, 0)
  })

  test('when the list has one item', () => {
    const result = listHelper.totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5 )
  })

  test('when the list has 3 items', () => {
    const result = listHelper.totalLikes(listWithThreeBlogs)
    assert.strictEqual(result, 30)
  })

  test('when some blogs do not contain likes field', () => {
    const result = listHelper.totalLikes(listWithSomeMissingLikeBlog)
    assert.strictEqual(result, 12)
  })
})


describe('favorite blog', () => {
  const listWithOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      likes: 5,
      __v: 0
    },
  ]
  const listWithTwoBlogs = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      likes: 51,
      __v: 0
    },
    {
      _id: 'b54a676234d17f85a422aa71',
      title: 'Implicit Knowledge in a Nutshell',
      author: 'Tradijks',
      url: 'https://homepages.cwi.nl',
      likes: 5,
      __v: 0
    },
  ]
  const listWithThreeBlogs = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      likes: 51,
      __v: 0
    },
    {
      _id: 'b54a676234d17f85a422aa71',
      title: 'Implicit Knowledge in a Nutshell',
      author: 'Tradijks',
      url: 'https://homepages.cwi.nl',
      likes: 5,
      __v: 0
    },
    {
      _id: '3417f85a422aa71db54a6762',
      title: 'Explicit Knowledge in a Nutshell',
      author: 'Rami',
      url: 'https://homepages.cwi.nl',
      likes: 532,
      __v: 0
    }
  ]
  test('when the list is empty', () => {
    const result = listHelper.favoriteBlog([])
    assert.deepStrictEqual(result, null)
  })
  test('when the list has 1 item', () => {
    const result = listHelper.favoriteBlog(listWithOneBlog)
    assert.deepStrictEqual(result, listWithOneBlog[0])
  })
  test('when the list has 2 items', () => {
    const result = listHelper.favoriteBlog(listWithTwoBlogs)
    assert.deepStrictEqual(result, listWithTwoBlogs[0])
  })
  test('when the list has 3 items', () => {
    const result = listHelper.favoriteBlog(listWithThreeBlogs)
    assert.deepStrictEqual(result, listWithThreeBlogs[2])
  })
})

describe('most blogs', () => {
  const listOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      likes: 5,
      __v: 0
    }
  ]

  const listThreeBlogs = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      likes: 5,
      __v: 0
    },
    {
      _id: '1b54a676234d17f85a422aa7',
      title: 'My first article',
      author: 'Ghassen',
      url: 'https://homepages.cwi.nl',
      likes: 5,
      __v: 0
    },
    {
      _id: 'a676234d17f85a422aa71b54',
      title: 'Shortest Path to a Peaceful Mind',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      likes: 25,
      __v: 0
    }
  ]
  test('when the list is empty', () => {
    const result = listHelper.mostBlogs([])
    assert.deepStrictEqual(result, null)
  })
  test('when the list has one blog', () => {
    const result = listHelper.mostBlogs(listOneBlog)
    const expected = {
      author: 'Edsger W. Dijkstra',
      blogs: 1
    }
    assert.deepStrictEqual(result, expected)
  })
  test('when author has two article', () => {
    const result = listHelper.mostBlogs(listThreeBlogs)
    const expected = {
      author: 'Edsger W. Dijkstra',
      blogs: 2
    }
    assert.deepStrictEqual(result, expected)
  })
})



describe('most likes', () => {
  const listWithOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      likes: 5,
      __v: 0
    },
  ]
  const listWithThreeBlogs = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      likes: 46,
      __v: 0
    },
    {
      _id: 'b54a676234d17f85a422aa71',
      title: 'Implicit Knowledge in a Nutshell',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl',
      likes: 54,
      __v: 0
    },
    {
      _id: 'b54a676234d17f85a422aa71',
      title: 'Explicit Knowledge in a Nutshell',
      author: 'Sam Rami',
      url: 'https://homepages.cwi.nl',
      likes: 60,
      __v: 0
    }
  ]
  test('when list is empty', () => {
    const result = listHelper.mostLikes([])
    assert.deepStrictEqual(result, null)
  })
  test('when list has one blog', () => {
    const result = listHelper.mostLikes(listWithOneBlog)
    const expected = {
      author: 'Edsger W. Dijkstra',
      likes: 5
    }
    assert.deepStrictEqual(result, expected)
  })
  test('when list has three blogs', () => {
    const result = listHelper.mostLikes(listWithThreeBlogs)
    const expected = {
      author: 'Edsger W. Dijkstra',
      likes: 100
    }
    assert.deepStrictEqual(result, expected)
  })


})