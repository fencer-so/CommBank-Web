import { faCalendarAlt } from '@fortawesome/free-regular-svg-icons'
import { faDollarSign, IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { MaterialUiPickersDate } from '@material-ui/pickers/typings/date'
import 'date-fns'
import { BaseEmoji } from 'emoji-mart'
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { updateGoal as updateGoalApi } from '../../../api/lib'
import { Goal } from '../../../api/types'
import { selectGoalsMap, updateGoal as updateGoalRedux } from '../../../store/goalsSlice'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import DatePicker from '../../components/DatePicker'
import EmojiPicker from '../../components/EmojiPicker'
import { Theme } from '../../components/Theme'
import AddIconButton from './AddIconButton'
import GoalIcon from './GoalIcon'

type Props = { goal: Goal }

export function GoalManager(props: Props) {
  const dispatch = useAppDispatch()

  const goal = useAppSelector(selectGoalsMap)[props.goal.id]

  const [name, setName] = useState<string | null>(null)
  const [targetDate, setTargetDate] = useState<Date | null>(null)
  const [targetAmount, setTargetAmount] = useState<number | null>(null)
  const [icon, setIcon] = useState<string | null>(null)
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState<boolean>(false)

  useEffect(() => {
    setName(props.goal.name)
    setTargetDate(props.goal.targetDate)
    setTargetAmount(props.goal.targetAmount)
    setIcon(props.goal.icon ?? null)
  }, [
    props.goal.id,
    props.goal.name,
    props.goal.targetDate,
    props.goal.targetAmount,
    props.goal.icon,
  ])

  useEffect(() => {
    if (goal) {
      setName(goal.name)
      setTargetDate(goal.targetDate)
      setTargetAmount(goal.targetAmount)
      setIcon(goal.icon ?? null)
    }
  }, [goal])

  const persistGoal = async (overrides: Partial<Goal>) => {
    const baseGoal = goal ?? props.goal
    const updatedGoal: Goal = {
      ...baseGoal,
      name: name ?? baseGoal.name,
      targetDate: targetDate ?? baseGoal.targetDate,
      targetAmount: targetAmount ?? baseGoal.targetAmount,
      icon: icon !== undefined ? icon : (baseGoal.icon ?? null),
      ...overrides,
    }
    dispatch(updateGoalRedux(updatedGoal))
    await updateGoalApi(baseGoal.id, updatedGoal)
  }

  const updateNameOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextName = event.target.value
    setName(nextName)
    void persistGoal({ name: nextName })
  }

  const updateTargetAmountOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = event.target.value
    if (rawValue.trim() === '') {
      setTargetAmount(0)
      void persistGoal({ targetAmount: 0 })
      return
    }
    const parsedAmount = parseFloat(rawValue)
    if (!Number.isNaN(parsedAmount)) {
      setTargetAmount(parsedAmount)
      void persistGoal({ targetAmount: parsedAmount })
    }
  }

  const pickDateOnChange = (date: MaterialUiPickersDate) => {
    if (date != null) {
      setTargetDate(date)
      void persistGoal({ targetDate: date })
    }
  }

  const pickEmojiOnClick = (emoji: BaseEmoji, event: React.MouseEvent) => {
    event.stopPropagation()
    const nextIcon = emoji.native ?? emoji.colons ?? null
    setIcon(nextIcon)
    setIsEmojiPickerOpen(false)
    void persistGoal({ icon: nextIcon })
  }

  const toggleEmojiPicker = () => {
    setIsEmojiPickerOpen((prev) => !prev)
  }

  const hasIcon = Boolean(icon)

  return (
    <GoalManagerContainer>
      <HeaderRow>
        <GoalIconContainer shouldShow={hasIcon}>
          <GoalIcon icon={icon} onClick={toggleEmojiPicker} />
        </GoalIconContainer>
        <AddIconButtonContainer shouldShow={!hasIcon}>
          <AddIconButton hasIcon={hasIcon} onClick={toggleEmojiPicker} />
        </AddIconButtonContainer>
        <NameInput value={name ?? ''} onChange={updateNameOnChange} />
      </HeaderRow>

      <EmojiPickerContainer isOpen={isEmojiPickerOpen} hasIcon={hasIcon}>
        <EmojiPicker onClick={pickEmojiOnClick} />
      </EmojiPickerContainer>

      <Group>
        <Field name="Target Date" icon={faCalendarAlt} />
        <Value>
          <DatePicker value={targetDate} onChange={pickDateOnChange} />
        </Value>
      </Group>

      <Group>
        <Field name="Target Amount" icon={faDollarSign} />
        <Value>
          <StringInput value={targetAmount ?? ''} onChange={updateTargetAmountOnChange} />
        </Value>
      </Group>

      <Group>
        <Field name="Balance" icon={faDollarSign} />
        <Value>
          <StringValue>{(goal ?? props.goal).balance}</StringValue>
        </Value>
      </Group>

      <Group>
        <Field name="Date Created" icon={faCalendarAlt} />
        <Value>
          <StringValue>
            {new Date((goal ?? props.goal).created).toLocaleDateString()}
          </StringValue>
        </Value>
      </Group>
    </GoalManagerContainer>
  )
}

type FieldProps = { name: string; icon: IconDefinition }
type AddIconButtonContainerProps = { shouldShow: boolean }
type GoalIconContainerProps = { shouldShow: boolean }
type EmojiPickerContainerProps = { isOpen: boolean; hasIcon: boolean }

const Field = (props: FieldProps) => (
  <FieldContainer>
    <FontAwesomeIcon icon={props.icon} size="2x" />
    <FieldName>{props.name}</FieldName>
  </FieldContainer>
)

const GoalManagerContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  height: 100%;
  width: 100%;
  position: relative;
`

const HeaderRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
`

const AddIconButtonContainer = styled.div<AddIconButtonContainerProps>`
  display: ${({ shouldShow }) => (shouldShow ? 'flex' : 'none')};
  cursor: pointer;
`

const GoalIconContainer = styled.div<GoalIconContainerProps>`
  display: ${({ shouldShow }) => (shouldShow ? 'flex' : 'none')};
  cursor: pointer;
`

const EmojiPickerContainer = styled.div<EmojiPickerContainerProps>`
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
  position: relative;
  z-index: 10;
  margin-top: 0.5rem;
`

const Group = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  margin-top: 1.25rem;
  margin-bottom: 1.25rem;
`
const NameInput = styled.input`
  display: flex;
  background-color: transparent;
  outline: none;
  border: none;
  font-size: 4rem;
  font-weight: bold;
  color: ${({ theme }: { theme: Theme }) => theme.text};
`

const FieldName = styled.h1`
  font-size: 1.8rem;
  margin-left: 1rem;
  color: rgba(174, 174, 174, 1);
  font-weight: normal;
`
const FieldContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 20rem;

  svg {
    color: rgba(174, 174, 174, 1);
  }
`
const StringValue = styled.h1`
  font-size: 1.8rem;
  font-weight: bold;
`
const StringInput = styled.input`
  display: flex;
  background-color: transparent;
  outline: none;
  border: none;
  font-size: 1.8rem;
  font-weight: bold;
  color: ${({ theme }: { theme: Theme }) => theme.text};
`

const Value = styled.div`
  margin-left: 2rem;
`