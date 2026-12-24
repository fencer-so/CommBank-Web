import { faBell, faEnvelope } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import styled from 'styled-components'
import CommBank from '../../../assets/images/commbank.svg'
import Tag from '../../../assets/images/tag.png'
import { useAppSelector } from '../../../store/hooks'
import { selectUser } from '../../../store/userSlice'
import ThemeSwitcher from '../../features/themeswitcher/ThemeSwitcher'
import { media } from '../../utils/media'

export default function Navbar() {
  const user = useAppSelector(selectUser)

  return (
    <Container>
      <MobileLogo src={CommBank} alt="CommBank" />

      <NavbarActions>
        <NavbarAction>
          <ThemeSwitcher />
        </NavbarAction>

        <NavbarAction>
          <FontAwesomeIcon icon={faEnvelope} size="2x" />
        </NavbarAction>

        <NavbarAction>
          <FontAwesomeIcon icon={faBell} size="2x" />
        </NavbarAction>

        <UserGroup>
          <NavbarAction>
            <Avatar src={Tag} alt={user?.name ?? 'User avatar'} />
          </NavbarAction>

          <UserNameAndEmailGroup>
            <span>{user?.name}</span>
            <span>{user?.email}</span>
          </UserNameAndEmailGroup>
        </UserGroup>
      </NavbarActions>
    </Container>
  )
}

const Container = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  position: sticky;
  top: 0;
  padding: 1.2rem 2rem;
  width: 100%;
  min-height: 7rem;
  background-color: ${({ theme }) => theme.background};
  z-index: 10;

  ${media('<=tablet')} {
    justify-content: space-between;
    padding: 1rem 1.6rem;
  }
`

const MobileLogo = styled.img`
  display: none;
  width: 40px;
  height: 40px;

  ${media('<=tablet')} {
    display: block;
  }
`

const NavbarActions = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
`

const NavbarAction = styled.a`
  margin: 0.8rem;

  ${media('<tablet')} {
    margin: 0.5rem;
  }
`

const Avatar = styled.img`
  width: 44px;
  height: 44px;
  border-radius: 50%;

  ${media('<tablet')} {
    width: 36px;
    height: 36px;
  }
`

const UserGroup = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
`

const UserNameAndEmailGroup = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: flex-start;

  ${media('<tablet')} {
    display: none;
  }
`
