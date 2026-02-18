const user1 = {
  username: "kindredSpirit",
  name: "sami",
  password: "correct-horse-battery-staple"
}
const user2 = {
  username: "TeaDrivenDevelopement",
  name: "tea",
  password: "red-sea-galaxy-tea"
}



const loginWith = async (page, username, password) => {
  const usernameInput = page.getByLabel('username')
  const passwordInput = page.getByLabel('password')
  await usernameInput.fill(username)
  await passwordInput.fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const createBlogWith = async(page, title, author, url) => {
  const createBlogButton = page.getByRole('button', { name: /^create$/i })
  const titleInput = page.getByLabel(/^title$/i)
  const authorInput = page.getByLabel(/^author$/i)
  const urlInput = page.getByLabel(/^url$/i)

  await titleInput.fill(title)
  await authorInput.fill(author)
  await urlInput.fill(url)
  await createBlogButton.click()
}

const likeBlogByTitle = async (page, title, likes) => {
  const blog = page.locator('.blog').getByText(title).locator('..')
  await blog.getByRole('button', {name: 'view'}).click()
  for (let i = 1; i <= likes; i++) {
    await blog.getByRole('button', {name: 'like'}).click()
    await blog.getByText(`likes ${i}`).waitFor()
  }
}

module.exports = {
  user1,
  user2,
  loginWith,
  createBlogWith,
  likeBlogByTitle
}

