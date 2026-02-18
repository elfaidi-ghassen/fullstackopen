const { test, expect, describe, beforeEach } = require('@playwright/test')
const { user1, user2, loginWith, createBlogWith, likeBlogByTitle } = require('./helper')

describe('Blog app', () => { 
  beforeEach(async({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {data: user1})
    await request.post('/api/users', {data: user2})
    await page.goto('/')
  })

  test('login form is shown', async ({ page }) => {
    const button = page.getByRole('button', { name: 'login' })
    await expect(button).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, user1.username, user1.password)
      await expect(page.getByText(/^logged in successfully$/i)).toBeVisible()
    })
    
    test('fails with incorrect credentials', async ({ page }) => {
      await loginWith(page, user1.username, "WRONG_PASSWORD")
      await expect(page.getByText(/^invalid username or password$/i)).toBeVisible()
    })
  })
  describe('When user is logged in', () => { 
    beforeEach(async ({ page }) => {
      await loginWith(page, user1.username, user1.password)
    })
    test('that a new blog can be added', async ({ page }) => {
      const displayFormButton = page.getByRole('button', { name: /^create new blog$/i })
      await displayFormButton.click()
      await createBlogWith(page, 'example', 'someone', 'www.blog.com')
      await expect(page.getByText(/^example someone$/i)).toBeVisible()
    })
    describe('and there is a blog added by them', () => { 
      beforeEach(async ({ page }) => {
        const displayFormButton = page.getByRole('button', { name: /^create new blog$/i })
        await displayFormButton.click()
        await createBlogWith(page, 'example', 'someone', 'www.blog.com')
      })
      test('succeeds when the blog can be liked', async ({ page }) => {
        const blog = page.getByText('example someone').locator('..')
        await blog.getByRole('button', {name: 'view'}).click()
        await blog.getByRole('button', {name: 'like'}).click()
        await expect(blog.getByText('likes 1')).toBeVisible()
      })
      test('succeeds when the blog can be deleted', async ({ page }) => {
        const blog = page.locator('.blog').filter({hasText: 'example someone'})
        await blog.getByRole('button', {name: 'view'}).click()
        page.on('dialog', dialog => dialog.accept())
        await blog.getByRole('button', {name: 'remove'}).click()
        
        await expect(blog).not.toBeVisible()
      })
      describe('and they log out, another user logs in', () => {
        beforeEach(async ({ page }) => {
          await page.getByRole('button', { name: 'logout'}).click()
          await loginWith(page, user2.username, user2.password)
        })
        test('that the the delete button is not visible', async({ page }) => {
          const blog = page.locator('.blog').filter({hasText: 'example someone'})
          await blog.getByRole('button', {name: 'view'}).click()
          const removeButton = blog.getByRole('button', {name: 'remove'})
          expect(removeButton).not.toBeVisible()
        })
      })
    })
    describe('and there are multiple blogs', () => {
      test('succeeds if the blogs are ordered by likes', async ({ page }) => {
        await page.getByRole('button', {name: 'create new blog'}).click()
        for (let i = 0; i < 5; i++) {
          await createBlogWith(page, `title${i}`, `author${i}`, `url${i}`)
          await likeBlogByTitle(page, `title${i}`, i)
        }
        page.pause()
        await expect(page.locator('.blog-likes > span'))
          .toHaveText(["likes 4", "likes 3", "likes 2", "likes 1", "likes 0"])
      })
    })
  })
})