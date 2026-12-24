import React, { useState } from 'react'
import styled from 'styled-components'
import { TransparentButton } from '../../../components/TransparentButton'
import { media } from '../../../utils/media'
import GoalCard from './GoalCard'

type Props = { ids: string[] | null }

const INITIAL_VISIBLE_GOALS = 12

export default function GoalsContent(props: Props) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_GOALS)

  if (!props.ids) return null

  const visibleIds = props.ids.slice(0, visibleCount)
  const remaining = props.ids.length - visibleIds.length

  return (
    <Container>
      {visibleIds.map((id) => (
        <GoalCard key={id} id={id} />
      ))}

      {remaining > 0 ? (
        <ShowMoreButton onClick={() => setVisibleCount((prev) => prev + INITIAL_VISIBLE_GOALS)}>
          <span>+{remaining} more</span>
        </ShowMoreButton>
      ) : null}
    </Container>
  )
}

const Container = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: stretch;
  width: 100%;
  gap: 1.6rem;
  padding: 2rem 0.6rem;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(174, 174, 174, 0.4) transparent;

  &::-webkit-scrollbar {
    height: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(174, 174, 174, 0.4);
    border-radius: 3px;
  }

  ${media('<tablet')} {
    width: 100%;
    padding: 1.6rem 0.4rem;
    gap: 1.2rem;
  }
`

const ShowMoreButton = styled(TransparentButton)`
  flex: 0 0 auto;
  min-width: 100px;
  min-height: 150px;
  border-radius: 2rem;
  border: 1px dashed rgba(174, 174, 174, 0.5);
  color: rgba(174, 174, 174, 1);
  font-size: 1.3rem;
  font-weight: 500;
  padding: 1rem;
  transition: border-color 0.15s ease, opacity 0.15s ease;

  &:hover {
    border-color: rgba(174, 174, 174, 0.9);
    opacity: 0.9;
  }
`
