
import { faCalendarAlt } from '@fortawesome/free-regular-svg-icons'
import { faDollarSign, IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { MaterialUiPickersDate } from '@material-ui/pickers/typings/date'
import { Picker } from 'emoji-mart'
import 'date-fns'
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { updateGoal as updateGoalApi } from '../../../api/lib'
import { Goal } from '../../../api/types'
import { selectGoalsMap, updateGoal as updateGoalRedux } from '../../../store/goalsSlice'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import DatePicker from '../../components/DatePicker'
import { Theme } from '../../components/Theme'

type Props = { goal: Goal }

export function GoalManager(props: Props) {
  const dispatch = useAppDispatch()
  const goal = useAppSelector(selectGoalsMap)[props.goal.id]
  const currentGoal = goal ?? props.goal

  const [name, setName] = useState<string | null>(null)
  const [targetDate, setTargetDate] = useState<Date | null>(null)
  const [targetAmount, setTargetAmount] = useState<number | null>(null)
  const [emojiPickerOpen, setEmojiPickerOpen] = useState(false)

  useEffect(() => {
    setName(currentGoal.name)
    setTargetDate(currentGoal.targetDate)
    setTargetAmount(currentGoal.targetAmount)
  }, [
    currentGoal.id,
    currentGoal.name,
    currentGoal.targetDate,
    currentGoal.targetAmount,
  ])

  const saveGoal = (updatedGoal: Goal) => {
    dispatch(updateGoalRedux(updatedGoal))
    updateGoalApi(updatedGoal.id, updatedGoal)
  }

  const updateNameOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextName = event.target.value
    setName(nextName)

    saveGoal({
      ...currentGoal,
      name: nextName,
    })
  }

  const updateTargetAmountOnChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const nextTargetAmount = parseFloat(event.target.value)
    setTargetAmount(nextTargetAmount)

    saveGoal({
      ...currentGoal,
      name: name ?? currentGoal.name,
      targetDate: targetDate ?? currentGoal.targetDate,
      targetAmount: nextTargetAmount,
    })
  }

  const pickDateOnChange = (date: MaterialUiPickersDate) => {
    if (date != null) {
      setTargetDate(date)

      saveGoal({
        ...currentGoal,
        name: name ?? currentGoal.name,
        targetDate: date,
        targetAmount: targetAmount ?? currentGoal.targetAmount,
      })
    }
  }

  const pickEmojiOnClick = async (emoji: any) => {
    const updatedGoal: Goal = {
      ...currentGoal,
      icon: emoji.native,
    }

    const saved = await updateGoalApi(updatedGoal.id, updatedGoal)

    if (saved) {
      dispatch(updateGoalRedux(updatedGoal))
      setEmojiPickerOpen(false)
    } else {
      alert('Could not save the emoji. Please try again.')
    }
  }

  return (
    <GoalManagerContainer>
      <GoalHeader>
        <IconButton
          type="button"
          onClick={() => setEmojiPickerOpen(!emojiPickerOpen)}
          title="Choose a goal icon"
        >
          {currentGoal.icon || '➕'}
        </IconButton>

        <NameInput
          value={name ?? ''}
          onChange={updateNameOnChange}
          placeholder="Goal name"
        />
      </GoalHeader>

      <EmojiPickerContainer isOpen={emojiPickerOpen}>
        <Picker
          onSelect={pickEmojiOnClick}
          showPreview={false}
          showSkinTones={false}
          native
        />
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
          <StringInput
            type="number"
            value={targetAmount ?? ''}
            onChange={updateTargetAmountOnChange}
          />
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
          <StringValue>
            {new Date(currentGoal.created).toLocaleDateString()}
          </StringValue>
        </Value>
      </Group>
    </GoalManagerContainer>
  )
}

type FieldProps = { name: string; icon: IconDefinition }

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

const GoalHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
`

const IconButton = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 3.5rem;
  padding: 0.5rem;
  margin-right: 1rem;
`

type EmojiPickerContainerProps = { isOpen: boolean }

const EmojiPickerContainer = styled.div<EmojiPickerContainerProps>`
  display: ${(props) => (props.isOpen ? 'block' : 'none')};
  position: absolute;
  top: 6rem;
  left: 0;
  z-index: 10;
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
  width: 100%;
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
