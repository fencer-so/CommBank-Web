import axios from 'axios'
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { API_ROOT } from '../../../../api/lib'
import { Tag, Transaction } from '../../../../api/types'
import Chip from '../../../components/Chip'

type Props = { transaction: Transaction }

export function TransactionItem(props: Props) {
  const [tags, setTags] = useState<Tag[] | null>(null)

  useEffect(() => {
    async function fetch(tagId: string): Promise<Tag> {
      const response = await axios.get(`${API_ROOT}/api/Tag/${tagId}`)
      return response.data
    }

    async function fetchAll() {
      const tags: Tag[] = []
      for (const tagId of props.transaction.tagIds) {
        const tag = await fetch(tagId)
        tags.push(tag)
      }

      setTags(tags)
    }

    fetchAll()
  }, [props.transaction.tagIds])

  return (
    <Container>
      <Content>
        <h6 className="description">{props.transaction.description}</h6>

        <TagsWrapper>
          {tags ? tags.map((tag) => <Chip key={tag.id} label={tag.name} />) : null}
        </TagsWrapper>

        <h6 className="datetime">{`${new Date(
          props.transaction.dateTime,
        ).toLocaleDateString()}`}</h6>

        <h6 className="price">{`${
          props.transaction.transactionType === 'Credit'
            ? `$${props.transaction.amount}`
            : `-$${props.transaction.amount}`
        }`}</h6>
      </Content>
      <Divider />
    </Container>
  )
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
`

const Divider = styled.div`
  width: 100%;
  height: 0.2px;
  background-color: rgba(174, 174, 174, 0.6);
`

const TagsWrapper = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 0.4rem;
`

const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto auto;
  align-items: center;
  gap: 0.8rem;
  padding: 1rem 0;

  h6 {
    font-size: 1.2rem;
    margin: 0;
  }

  h6.description {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  h6.datetime {
    color: rgba(174, 174, 174, 1);
    font-weight: bold;
    white-space: nowrap;
    text-align: right;
  }

  h6.price {
    min-width: 6.4rem;
    text-align: right;
    white-space: nowrap;
  }

  @media (max-width: 480px) {
    grid-template-columns: minmax(0, 1fr) auto auto;

    ${TagsWrapper} {
      grid-column: 1 / -1;
      order: 4;
    }
  }
`
