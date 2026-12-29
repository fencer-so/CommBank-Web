import { faCalendarAlt, faSmile } from '@fortawesome/free-regular-svg-icons'
import { faDollarSign, IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { MaterialUiPickersDate } from '@material-ui/pickers/typings/date'
import 'date-fns'
import { BaseEmoji, Picker } from 'emoji-mart'
import 'emoji-mart/css/emoji-mart.css'
import { selectMode } from '../../../store/themeSlice'
import { TransparentButton } from '../../components/TransparentButton'
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { updateGoal as updateGoalApi } from '../../../api/lib'
import { Goal } from '../../../api/types'
import { selectGoalsMap, updateGoal as updateGoalRedux } from '../../../store/goalsSlice'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import DatePicker from '../../components/DatePicker'
import { Theme } from '../../components/Theme'

type IconGoal = Goal & { icon?: string | null }
type Props = { goal: IconGoal }
type PickerProps = { onClick: (emoji: BaseEmoji, event: React.MouseEvent) => void }

export function EmojiPicker({ onClick }: PickerProps) {
  const theme = useAppSelector(selectMode)
  return (
    <Picker
      theme={theme}
      showPreview={false}
      showSkinTones={false}
      color="#ffcc00"
      onClick={onClick}
    />
  )
}

export function GoalManager(props: Props) {
  const dispatch = useAppDispatch()
  const goal: IconGoal = useAppSelector(selectGoalsMap)[props.goal.id] ?? props.goal
  const [emojiPickerIsOpen, setEmojiPickerIsOpen] = useState(false)
  const [icon, setIcon] = useState(goal.icon)
  const [amount, setAmount] = useState(String(goal.targetAmount))

  useEffect(() => {
    setIcon(goal.icon)
    setEmojiPickerIsOpen(false)
  }, [goal.id, goal.icon])

  useEffect(() => {
    setAmount(String(goal.targetAmount))
  }, [goal.id, goal.targetAmount])

  const saveGoal = (changes: Partial<IconGoal>) => {
    const updatedGoal = { ...goal, ...changes }
    dispatch(updateGoalRedux(updatedGoal))
    void updateGoalApi(goal.id, updatedGoal)
  }

  const addIconOnClick = (event: React.MouseEvent) => {
    event.stopPropagation()
    setEmojiPickerIsOpen((open) => !open)
  }

  const pickEmojiOnClick = (emoji: BaseEmoji, event: React.MouseEvent) => {
    event.stopPropagation()
    if (!emoji.native) return
    setIcon(emoji.native)
    setEmojiPickerIsOpen(false)
    saveGoal({ icon: emoji.native })
  }

  const updateTargetAmountOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setAmount(value)
    if (value.trim() && Number.isFinite(Number(value))) {
      saveGoal({ targetAmount: Number(value) })
    }
  }

  const pickDateOnChange = (date: MaterialUiPickersDate) => {
    if (date != null) saveGoal({ targetDate: date })
  }

  return (
    <GoalManagerContainer
      onClick={() => setEmojiPickerIsOpen(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && emojiPickerIsOpen) {
          event.stopPropagation()
          setEmojiPickerIsOpen(false)
        }
      }}
    >
      <IconArea>
        <TransparentButton
          type="button"
          aria-label={icon ? 'Change icon' : 'Add icon'}
          aria-expanded={emojiPickerIsOpen}
          onClick={addIconOnClick}
        >
          {icon ? (
            <GoalIcon>{icon}</GoalIcon>
          ) : (
            <AddIconButtonText>
              <FontAwesomeIcon icon={faSmile} size="lg" /> Add icon
            </AddIconButtonText>
          )}
        </TransparentButton>
        {emojiPickerIsOpen && (
          <EmojiPickerContainer onClick={(event) => event.stopPropagation()}>
            <EmojiPicker onClick={pickEmojiOnClick} />
          </EmojiPickerContainer>
        )}
      </IconArea>
      <NameInput
        value={goal.name ?? ''}
        onChange={(event) => saveGoal({ name: event.target.value })}
      />

      <Group>
        <Field name="Target Date" icon={faCalendarAlt} />
        <Value>
          <DatePicker value={goal.targetDate} onChange={pickDateOnChange} />
        </Value>
      </Group>

      <Group>
        <Field name="Target Amount" icon={faDollarSign} />
        <Value>
          <StringInput value={amount} onChange={updateTargetAmountOnChange} />
        </Value>
      </Group>

      <Group>
        <Field name="Balance" icon={faDollarSign} />
        <Value>
          <StringValue>{goal.balance}</StringValue>
        </Value>
      </Group>

      <Group>
        <Field name="Date Created" icon={faCalendarAlt} />
        <Value>
          <StringValue>{new Date(goal.created).toLocaleDateString()}</StringValue>
        </Value>
      </Group>
    </GoalManagerContainer>
  )
}

type FieldProps = { name: string; icon: IconDefinition }

const IconArea = styled.div`
  position: relative;
`

const GoalIcon = styled.span`
  font-size: 5.5rem;
`

const AddIconButtonText = styled.span`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  color: ${({ theme }: { theme: Theme }) => theme.text};
  font-size: 1.6rem;
`

const EmojiPickerContainer = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 10;
  max-height: 55vh;
  max-width: 85vw;
  overflow: auto;
`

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
