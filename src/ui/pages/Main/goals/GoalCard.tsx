import { faSmile } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import styled from 'styled-components'
import { selectGoalsMap } from '../../../../store/goalsSlice'
import { useAppDispatch, useAppSelector } from '../../../../store/hooks'
import {
  setContent as setContentRedux,
  setIsOpen as setIsOpenRedux,
  setType as setTypeRedux,
} from '../../../../store/modalSlice'
import { Card } from '../../../components/Card'

type Props = { id: string }

export default function GoalCard(props: Props) {
  const dispatch = useAppDispatch()

  const goal = useAppSelector(selectGoalsMap)[props.id]

  if (!goal) return null

  const onClick = (event: React.MouseEvent) => {
    event.stopPropagation()
    dispatch(setContentRedux(goal))
    dispatch(setTypeRedux('Goal'))
    dispatch(setIsOpenRedux(true))
  }

  const asLocaleDateString = (date: Date) => new Date(date).toLocaleDateString()
  const hasValidIcon = typeof goal.icon === 'string' && goal.icon.trim().length > 0

  return (
    <Container key={goal.id} onClick={onClick}>
      <TargetAmount>${goal.targetAmount}</TargetAmount>
      <TargetDate>{asLocaleDateString(goal.targetDate)}</TargetDate>
      {hasValidIcon ? (
        <Icon>{goal.icon}</Icon>
      ) : (
        <FallbackIcon aria-label="No goal icon" data-testid="goal-icon-fallback">
          <FontAwesomeIcon icon={faSmile} />
        </FallbackIcon>
      )}
    </Container>
  )
}

const Container = styled(Card)`
  display: flex;
  flex-direction: column;
  min-height: 140px;
  min-width: 140px;
  width: 33%;
  cursor: pointer;
  margin-left: 2rem;
  margin-right: 2rem;
  padding: 1.5rem 1rem;
  border-radius: 2rem;
  text-align: center;

  align-items: center;
`
const TargetAmount = styled.h2`
  font-size: 2rem;
`

const TargetDate = styled.h4`
  color: rgba(174, 174, 174, 1);
  font-size: 1rem;
`

const Icon = styled.h1`
  font-size: 5.5rem;
  line-height: 1.1;
  margin-top: 0.75rem;
`

const FallbackIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3.5rem;
  margin-top: 1.25rem;
  color: rgba(174, 174, 174, 0.55);

  svg {
    color: inherit;
  }
`
