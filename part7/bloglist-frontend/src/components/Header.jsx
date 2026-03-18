import { Link } from 'react-router-dom'
import styled from 'styled-components'

const Container = styled.div`
  width: 80%;
  margin: auto;
`
const StyledHeader = styled.header`
  background-color: #101010;
  color: white;
  font-size: 24px;
  font-weight: bold;
  padding: 10px;
`
const Header = () => {
  return (
    <StyledHeader>
      <Container>
        <Link to="/">BLOGGING</Link>
      </Container>
    </StyledHeader>
  )
}

export default Header
