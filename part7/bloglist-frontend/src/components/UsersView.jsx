import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { loadUsers } from '../reducers/usersReducer'
import { useEffect } from 'react'
import styled from 'styled-components'

const Table = styled.table`
  border-collapse: collapse;
`
const Row = styled.tr``
const TableData = styled.td`
  border: 1px solid #ddd;
  padding: 6px 10px;
`
const TableHeading = styled.td`
  border: 1px solid #ddd;
  padding: 6px 10px;
  font-weight: bold;
`
const UserLink = styled(Link)`
  text-decoration: underline;
`
const UsersView = () => {
  const users = useSelector((state) => state.users)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(loadUsers())
  }, [])

  return (
    <>
      <h2>Users</h2>
      <Table>
        <thead>
          <tr>
            <TableHeading></TableHeading>
            <TableHeading>blogs created</TableHeading>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <TableData>
                <UserLink to={`/users/${user.id}`}>{user.name}</UserLink>
              </TableData>
              <TableData>{user.blogs.length}</TableData>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  )
}

export default UsersView
