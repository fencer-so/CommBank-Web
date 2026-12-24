import React from 'react'
import styled from 'styled-components'
import CommBankCard from '../../../../assets/images/commbank_card.svg'
import { Card } from '../../../components/Card'
import { SectionHeading } from '../../../components/SectionHeading'
import { media } from '../../../utils/media'

export default function AccountsSection() {
  return (
    <Container>
      <TopGroup>
        <SectionHeading>Accounts</SectionHeading>
      </TopGroup>
      <Img src={CommBankCard} />
    </Container>
  )
}

const Container = styled(Card)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 3rem 2rem;
  width: 100%;
  max-width: 440px;
  min-height: 240px;
  border-radius: 2rem;
  margin-top: 1.6rem;
  margin-bottom: 1.6rem;

  ${media('<desktop')} {
    max-width: 520px;
  }

  ${media('<=tablet')} {
    max-width: 100%;
    padding: 2.4rem 1.6rem;
  }
`
const TopGroup = styled.div`
  display: flex;
  flex-direction: row;
  margin-bottom: 1.2rem;
`

const Img = styled.img`
  width: 100%;
  max-width: 350px;
  height: auto;
  object-fit: contain;
  align-self: center;
`
