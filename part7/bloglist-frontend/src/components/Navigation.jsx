import { useDispatch, useSelector } from 'react-redux'
import { setUser } from '../reducers/currentUserReducer'
import styled from 'styled-components'
import { Navigate, NavLink, useNavigate } from 'react-router-dom'
import Button from '../styles/Button'

const Container = styled.div`
  width: 80%;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`
const StyledNavLink = styled(NavLink)`
  padding: 10px;
  display: block;
  &.active {
    background-color: #075c51;
  }
`
const StyledNav = styled.nav`
  background-color: #202020;
  color: #fafafa;
  padding: 0;
`
const NavLinkGroup = styled.div`
  display: flex;
  align-items: center;
`
const NavLogoutSection = styled.div`
  & span {
    color: #ddd;
    padding: 10px;
  }
`

const LogoutButton = styled(Button)`
  border: 1px solid #ddd;
  color: #ddd;
  background-color: #363636;
`

const Navigation = () => {
  const currentUser = useSelector((state) => state.currentUser)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  return (
    <StyledNav>
      <Container>
        <NavLinkGroup>
          {currentUser && <StyledNavLink to="/blogs">blogs</StyledNavLink>}
          {currentUser && <StyledNavLink to="/users">users</StyledNavLink>}
          {!currentUser && <StyledNavLink to="/login">Login</StyledNavLink>}
        </NavLinkGroup>
        {currentUser && (
          <NavLogoutSection>
            <span>{currentUser.name} is logged in</span>
            <LogoutButton type="button" onClick={logoutHandler}>
              logout
            </LogoutButton>
          </NavLogoutSection>
        )}
      </Container>
    </StyledNav>
  )
  function logoutHandler(event) {
    window.localStorage.removeItem('currentUser')
    dispatch(setUser(null))
    navigate('/login')
  }
}

export default Navigation
