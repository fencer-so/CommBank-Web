import { faCalendarAlt } from '@fortawesome/free-regular-svg-icons'
import { faDollarSign, IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { MaterialUiPickersDate } from '@material-ui/pickers/typings/date'
import 'date-fns'
import { BaseEmoji, Picker } from 'emoji-mart'
import 'emoji-mart/css/emoji-mart.css'
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { updateGoal as updateGoalApi } from '../../../api/lib'
import { Goal } from '../../../api/types'
import { selectGoalsMap, updateGoal as updateGoalRedux } from '../../../store/goalsSlice'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import DatePicker from '../../components/DatePicker'
import { Theme } from '../../components/Theme'
import AddIconButton from './AddIconButton'
import GoalIcon from './GoalIcon'

type Props = {
  goal: Goal
}

export function GoalManager(props: Props) {
  const dispatch = useAppDispatch()
  const storeGoal = useAppSelector(selectGoalsMap)[props.goal.id]
  const currentGoal = storeGoal ?? props.goal

  const [name, setName] = useState<string | null>(currentGoal.name)
  const [targetDate, setTargetDate] = useState<Date | null>(currentGoal.targetDate)
  const [targetAmount, setTargetAmount] = useState<number | null>(currentGoal.targetAmount)
  const [icon, setIcon] = useState<string | null>(currentGoal.icon ?? null)
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState<boolean>(false)

  useEffect(() => {
    setName(currentGoal.name)
    setTargetDate(currentGoal.targetDate)
    setTargetAmount(currentGoal.targetAmount)
    setIcon(currentGoal.icon ?? null)
  }, [
    currentGoal.id,
    currentGoal.name,
    currentGoal.targetDate,
    currentGoal.targetAmount,
    currentGoal.icon,
  ])

  const persistGoal = (updatedGoal: Goal) => {
    dispatch(updateGoalRedux(updatedGoal))
    updateGoalApi(props.goal.id, updatedGoal)
  }

  const updateNameOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextName = event.target.value
    setName(nextName)
    persistGoal({
      ...currentGoal,
      name: nextName,
    })
  }

  const updateTargetAmountOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseFloat(event.target.value)
    const nextTargetAmount = Number.isNaN(parsed) ? 0 : parsed
    setTargetAmount(nextTargetAmount)
    persistGoal({
      ...currentGoal,
      name: name ?? currentGoal.name,
      targetDate: targetDate ?? currentGoal.targetDate,
      targetAmount: nextTargetAmount,
    })
  }

  const pickDateOnChange = (date: MaterialUiPickersDate) => {
    if (date != null) {
      setTargetDate(date)
      persistGoal({
        ...currentGoal,
        name: name ?? currentGoal.name,
        targetDate: date,
        targetAmount: targetAmount ?? currentGoal.targetAmount,
      })
    }
  }

  const handleToggleEmojiPicker = (event: React.MouseEvent) => {
    event.stopPropagation()
    setIsEmojiPickerOpen((prev) => !prev)
  }

  const pickEmojiOnClick = (emoji: BaseEmoji, event?: React.MouseEvent) => {
    event?.stopPropagation()
    const nextIcon = (emoji as BaseEmoji).native ?? currentGoal.icon ?? null
    setIcon(nextIcon)
    setIsEmojiPickerOpen(false)

    const updatedGoal: Goal = {
      ...currentGoal,
      icon: nextIcon,
      name: name ?? currentGoal.name,
      targetDate: targetDate ?? currentGoal.targetDate,
      targetAmount: targetAmount ?? currentGoal.targetAmount,
    }

    dispatch(updateGoalRedux(updatedGoal))
    updateGoalApi(props.goal.id, updatedGoal)
  }

  const hasIcon = Boolean(icon)

  return (
    <GoalManagerContainer>
      <HeaderRow>
        <GoalIconContainer shouldShow={hasIcon}>
          <GoalIcon icon={icon} onClick={handleToggleEmojiPicker} />
        </GoalIconContainer>

        <AddIconButtonContainer shouldShow={!hasIcon}>
          <AddIconButton hasIcon={hasIcon} onClick={handleToggleEmojiPicker} />
        </AddIconButtonContainer>

        <NameInput value={name ?? ''} onChange={updateNameOnChange} />
      </HeaderRow>

      <EmojiPickerContainer isOpen={isEmojiPickerOpen} hasIcon={hasIcon}>
        {isEmojiPickerOpen && (
          <Picker
            set="apple"
            onSelect={(emoji) => pickEmojiOnClick(emoji as BaseEmoji)}
            showPreview={false}
            showSkinTones={false}
          />
        )}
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
          <StringValue>{currentGoal.balance}</StringValue>
        </Value>
      </Group>

      <Group>
        <Field name="Date Created" icon={faCalendarAlt} />
        <Value>
          <StringValue>{new Date(currentGoal.created).toLocaleDateString()}</StringValue>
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
  width: 100%;
  margin-bottom: 0.75rem;
`

const GoalIconContainer = styled.div<GoalIconContainerProps>`
  display: ${({ shouldShow }) => (shouldShow ? 'flex' : 'none')};
  align-items: center;
`

const AddIconButtonContainer = styled.div<AddIconButtonContainerProps>`
  display: ${({ shouldShow }) => (shouldShow ? 'flex' : 'none')};
  align-items: center;
`

const EmojiPickerContainer = styled.div<EmojiPickerContainerProps>`
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
  position: relative;
  z-index: 20;
  margin-bottom: 1rem;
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
  flex: 1;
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

export default GoalManager