import { faCalendarAlt } from '@fortawesome/free-regular-svg-icons'
import {
  faDollarSign,
  IconDefinition,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { MaterialUiPickersDate } from '@material-ui/pickers/typings/date'
import 'date-fns'
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'

import { updateGoal as updateGoalApi } from '../../../api/lib'
import { Goal } from '../../../api/types'

import {
  selectGoalsMap,
  updateGoal as updateGoalRedux,
} from '../../../store/goalsSlice'

import {
  useAppDispatch,
  useAppSelector,
} from '../../../store/hooks'

import DatePicker from '../../components/DatePicker'
import { Theme } from '../../components/Theme'
import AddIconButton from './AddIconButton'
import GoalIcon from './GoalIcon'
import { BaseEmoji } from 'emoji-mart'
import EmojiPicker from '../../components/EmojiPicker'

type Props = {
  goal: Goal
}

export function GoalManager(props: Props) {
  const dispatch = useAppDispatch()

  // Always get the latest goal from Redux
  const goal = useAppSelector(selectGoalsMap)[props.goal.id]

  const [name, setName] = useState<string | null>(null)

  const [targetDate, setTargetDate] =
    useState<Date | null>(null)

  const [targetAmount, setTargetAmount] =
    useState<number | null>(null)

  const [icon, setIcon] =
    useState<string | null>(null)

  const [emojiPickerIsOpen, setEmojiPickerIsOpen] =
    useState(false)

  // Load goal details from Redux
  useEffect(() => {
    if (!goal) return

    setName(goal.name)
    setTargetDate(goal.targetDate)
    setTargetAmount(goal.targetAmount)
    setIcon(goal.icon)
  }, [goal])

  // Update goal name
  const updateNameOnChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const nextName = event.target.value

    setName(nextName)

    const updatedGoal: Goal = {
      ...goal,
      name: nextName,
    }

    dispatch(updateGoalRedux(updatedGoal))

    updateGoalApi(goal.id, updatedGoal)
  }

  // Update target amount
  const updateTargetAmountOnChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const nextTargetAmount =
      parseFloat(event.target.value)

    setTargetAmount(nextTargetAmount)

    const updatedGoal: Goal = {
      ...goal,
      targetAmount: nextTargetAmount,
    }

    dispatch(updateGoalRedux(updatedGoal))

    updateGoalApi(goal.id, updatedGoal)
  }

  // Update target date
  const pickDateOnChange = (
    date: MaterialUiPickersDate
  ) => {
    if (date != null) {
      setTargetDate(date)

      const updatedGoal: Goal = {
        ...goal,
        targetDate: date,
      }

      dispatch(updateGoalRedux(updatedGoal))

      updateGoalApi(goal.id, updatedGoal)
    }
  }

  // Check whether icon exists
  const hasIcon = () => icon != null

  // Open emoji picker
  const addIconOnClick = (
    event: React.MouseEvent
  ) => {
    event.stopPropagation()

    setEmojiPickerIsOpen(true)
  }

  // Select emoji
  const pickEmojiOnClick = (
    emoji: BaseEmoji,
    event: React.MouseEvent
  ) => {
    event.stopPropagation()

    setIcon(emoji.native)

    setEmojiPickerIsOpen(false)

    const updatedGoal: Goal = {
      ...goal,
      icon: emoji.native ?? goal.icon,
      name: name ?? goal.name,
      targetDate: targetDate ?? goal.targetDate,
      targetAmount: targetAmount ?? goal.targetAmount,
    }

    // Task 2: Update Redux store
    dispatch(updateGoalRedux(updatedGoal))

    // Task 3: Update database
    updateGoalApi(goal.id, updatedGoal)
  }

  return (
    <GoalManagerContainer>

      <NameInput
        value={name ?? ''}
        onChange={updateNameOnChange}
      />

      {hasIcon() && (
        <GoalIcon
          icon={goal.icon}
          onClick={addIconOnClick}
        />
      )}

      <AddIconButton
        hasIcon={hasIcon()}
        onClick={addIconOnClick}
      />

      <EmojiPickerContainer
        isOpen={emojiPickerIsOpen}
        hasIcon={hasIcon()}
        onClick={(event) => event.stopPropagation()}
      >
        <EmojiPicker onClick={pickEmojiOnClick} />
      </EmojiPickerContainer>

      <Group>
        <Field
          name="Target Date"
          icon={faCalendarAlt}
        />

        <Value>
          <DatePicker
            value={targetDate}
            onChange={pickDateOnChange}
          />
        </Value>
      </Group>

      <Group>
        <Field
          name="Target Amount"
          icon={faDollarSign}
        />

        <Value>
          <StringInput
            value={targetAmount ?? ''}
            onChange={updateTargetAmountOnChange}
          />
        </Value>
      </Group>

      <Group>
        <Field
          name="Balance"
          icon={faDollarSign}
        />

        <Value>
          <StringValue>
            {goal.balance}
          </StringValue>
        </Value>
      </Group>

      <Group>
        <Field
          name="Date Created"
          icon={faCalendarAlt}
        />

        <Value>
          <StringValue>
            {new Date(goal.created).toLocaleDateString()}
          </StringValue>
        </Value>
      </Group>

    </GoalManagerContainer>
  )
}

type FieldProps = {
  name: string
  icon: IconDefinition
}

type EmojiPickerContainerProps = {
  isOpen: boolean
  hasIcon: boolean
}

const EmojiPickerContainer =
  styled.div<EmojiPickerContainerProps>`
    display: ${(props) =>
      props.isOpen ? 'flex' : 'none'};

    position: absolute;

    top: ${(props) =>
      props.hasIcon ? '10rem' : '2rem'};

    left: 0;
  `

const Field = (props: FieldProps) => (
  <FieldContainer>

    <FontAwesomeIcon
      icon={props.icon}
      size="2x"
    />

    <FieldName>
      {props.name}
    </FieldName>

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

  color: ${({ theme }: { theme: Theme }) =>
    theme.text};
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

  color: ${({ theme }: { theme: Theme }) =>
    theme.text};
`

const Value = styled.div`
  margin-left: 2rem;
`