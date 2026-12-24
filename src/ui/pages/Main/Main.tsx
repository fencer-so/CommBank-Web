import React from 'react'
import styled from 'styled-components'
import Drawer from '../../surfaces/drawer/Drawer'
import Navbar from '../../surfaces/navbar/Navbar'
import { media } from '../../utils/media'
import AccountsSection from './accounts/AccountsSection'
import GoalsSection from './goals/GoalsSection'
import TransactionsSection from './transactions/TransactionsSection'

export default function Main() {
  return (
    <Container>
      <Drawer />

      <MainSection>
        <Navbar />

        <Content>
          <Group>
            <AccountsSection />
            <GoalsSection />
          </Group>
          <TransactionsSection />
        </Content>
      </MainSection>
    </Container>
  )
}

const Container = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 100vh;
  background-color: rgb(var(--background));
  overflow: hidden;

  ${media('<desktop')} {
    height: auto;
    min-height: 100vh;
    overflow-y: auto;
    overflow-x: hidden;
  }
`

const MainSection = styled.div`
  display: flex;
  flex-direction: column;
  width: calc(100% - 250px);
  height: 100%;
  min-width: 0;

  ${media('<=tablet')} {
    width: 100%;
  }

  ${media('<desktop')} {
    height: auto;
    min-height: 100vh;
  }
`

const Content = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  flex: 1;
  min-height: 0;
  justify-content: space-evenly;
  align-items: center;
  gap: 2.4rem;
  padding: 0 2.4rem 2.4rem;

  ${media('<desktop')} {
    flex-direction: column;
    justify-content: flex-start;
    flex-wrap: nowrap;
    padding: 0 2rem 3.2rem;
    overflow-y: auto;
  }

  ${media('<tablet')} {
    padding: 0 1.6rem 2.8rem;
    gap: 1.6rem;
  }
`

const Group = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 440px;
  align-items: center;
  justify-content: center;

  ${media('<desktop')} {
    max-width: 520px;
    justify-content: flex-start;
  }

  ${media('<=tablet')} {
    width: 100%;
    max-width: 100%;
  }
`
