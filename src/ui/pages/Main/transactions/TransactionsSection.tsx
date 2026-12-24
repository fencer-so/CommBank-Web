import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { getTransactions as getTransactionsApi } from '../../../../api/lib'
import { Transaction } from '../../../../api/types'
import { Card } from '../../../components/Card'
import { SectionHeading } from '../../../components/SectionHeading'
import { TransparentButton } from '../../../components/TransparentButton'
import { media } from '../../../utils/media'
import TransactionsContent from './TransactionsContent'

export default function TransactionsSection() {
  const [transactions, setTransactions] = useState<Transaction[] | null>(null)

  useEffect(() => {
    async function fetch() {
      const response = await getTransactionsApi()

      if (response !== null) {
        setTransactions(response)
      }
    }

    fetch()
  }, [])

  return (
    <Container>
      <TopGroup>
        <SectionHeading>Recent Transactions</SectionHeading>

        <TransparentButton>
          <h4 className="alert">See All</h4>
        </TransparentButton>
      </TopGroup>

      <TransactionsContent transactions={transactions} />
    </Container>
  )
}

const Container = styled(Card)`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 440px;
  min-height: 360px;
  max-height: 80vh;
  padding: 3rem 2rem;
  overflow-y: auto;
  border-radius: 2rem;
  margin-top: 1.6rem;
  margin-bottom: 1.6rem;
  scrollbar-width: thin;
  scrollbar-color: rgba(174, 174, 174, 0.35) transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
    margin: 1.6rem 0;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(174, 174, 174, 0.35);
    border-radius: 3px;
  }

  ${media('<desktop')} {
    max-width: 520px;
    max-height: 480px;
  }

  ${media('<=tablet')} {
    max-width: 100%;
    min-height: 280px;
    padding: 2.4rem 1.6rem;
  }
`

const TopGroup = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.2rem;

  h4.alert {
    font-size: 1.4rem;
    font-weight: bold;
  }
`
