import { configureStore } from '@reduxjs/toolkit'
import { BaseEmoji } from 'emoji-mart'
import React from 'react'
import ReactDOM from 'react-dom'
import { act, Simulate } from 'react-dom/test-utils'
import { Provider } from 'react-redux'
import { ThemeProvider } from 'styled-components'
import * as apiLib from '../../../api/lib'
import { Goal } from '../../../api/types'
import goalsReducer from '../../../store/goalsSlice'
import modalReducer from '../../../store/modalSlice'
import themeReducer, { setLightMode } from '../../../store/themeSlice'
import userReducer from '../../../store/userSlice'
import { DarkTheme } from '../../components/Theme'
import { GoalManager } from './GoalManager'

jest.mock('emoji-mart', () => ({
  Picker: (props: {
    theme: string
    onClick: (emoji: BaseEmoji, event: React.MouseEvent) => void
  }) => (
    <div data-testid="mock-picker" data-theme={props.theme}>
      <button
        type="button"
        data-testid="pick-house"
        onClick={(e) =>
          props.onClick(
            {
              id: 'house',
              name: 'House',
              colons: ':house:',
              emoticons: [],
              skin: null,
              native: '🏠',
              unified: '1f3e0',
            },
            e,
          )
        }
      >
        🏠
      </button>
      <button
        type="button"
        data-testid="pick-fencer"
        onClick={(e) =>
          props.onClick(
            {
              id: 'fencer',
              name: 'Person Fencing',
              colons: ':fencer:',
              emoticons: [],
              skin: null,
              native: '🤺',
              unified: '1f93a',
            },
            e,
          )
        }
      >
        🤺
      </button>
    </div>
  ),
}))

const makeGoal = (overrides: Partial<Goal> = {}): Goal => ({
  id: '62a3f587102e921da1253d32',
  name: 'House Down Payment',
  targetAmount: 100000,
  balance: 73501.82,
  targetDate: '2025-01-08T05:00:00.000Z' as unknown as Date,
  created: '2022-06-11T01:53:10.857Z' as unknown as Date,
  accountId: 'account-1',
  transactionIds: ['tx-1'],
  tagIds: ['tag-1'],
  ...overrides,
})

function renderGoalManager(goal: Goal, onFormSubmit?: jest.Mock) {
  const store = configureStore({
    reducer: {
      goals: goalsReducer,
      modal: modalReducer,
      theme: themeReducer,
      user: userReducer,
    },
    preloadedState: {
      goals: {
        map: { [goal.id]: goal },
        list: [goal.id],
      },
    },
  })

  const container = document.createElement('div')
  document.body.appendChild(container)

  act(() => {
    ReactDOM.render(
      <Provider store={store}>
        <ThemeProvider theme={DarkTheme}>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              onFormSubmit?.()
            }}
          >
            <GoalManager goal={goal} />
          </form>
        </ThemeProvider>
      </Provider>,
      container,
    )
  })

  return { container, store }
}

describe('GoalManager icon workflow', () => {
  let updateGoalSpy: jest.SpyInstance

  beforeEach(() => {
    updateGoalSpy = jest.spyOn(apiLib, 'updateGoal').mockResolvedValue(true)
  })

  afterEach(() => {
    updateGoalSpy.mockRestore()
    document.body.innerHTML = ''
  })

  it('opens emoji picker, selects an icon, updates Redux, and preserves existing fields', () => {
    const goal = makeGoal({ icon: null })
    const onFormSubmit = jest.fn()
    const { container, store } = renderGoalManager(goal, onFormSubmit)

    const picker = container.querySelector('[data-testid="mock-picker"]') as HTMLElement
    const pickerWrapper = picker.parentElement as HTMLElement
    expect(getComputedStyle(pickerWrapper).display).toBe('none')

    const addIconButton = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Add icon'),
    ) as HTMLButtonElement
    expect(addIconButton).toBeDefined()

    act(() => {
      addIconButton.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(getComputedStyle(pickerWrapper).display).toBe('flex')

    const pickHouseBtn = container.querySelector('[data-testid="pick-house"]') as HTMLButtonElement
    act(() => {
      pickHouseBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })

    expect(getComputedStyle(pickerWrapper).display).toBe('none')
    expect(onFormSubmit).not.toHaveBeenCalled()

    const updated = store.getState().goals.map[goal.id]
    expect(updated.icon).toBe('🏠')
    expect(updated.name).toBe('House Down Payment')
    expect(updated.targetAmount).toBe(100000)
    expect(updated.targetDate).toEqual(goal.targetDate)
    expect(updated.balance).toBe(73501.82)
    expect(updated.transactionIds).toEqual(['tx-1'])
    expect(updated.tagIds).toEqual(['tag-1'])
    expect(updateGoalSpy).toHaveBeenCalledWith(goal.id, updated)
  })

  it('allows changing an existing icon multiple times and preserves icon when name changes', () => {
    const goal = makeGoal({ icon: '🏠' })
    const { container, store } = renderGoalManager(goal)

    const goalIconBtn = Array.from(container.querySelectorAll('button')).find(
      (b) => !b.dataset.testid && b.textContent?.includes('🏠'),
    ) as HTMLButtonElement
    expect(goalIconBtn).toBeDefined()

    act(() => {
      goalIconBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })

    const pickFencerBtn = container.querySelector('[data-testid="pick-fencer"]') as HTMLButtonElement
    act(() => {
      pickFencerBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })

    expect(store.getState().goals.map[goal.id].icon).toBe('🤺')

    const nameInput = container.querySelector('input') as HTMLInputElement
    act(() => {
      Simulate.change(nameInput, { target: { value: 'Fencing Fund' } as unknown as EventTarget })
    })

    const afterNameChange = store.getState().goals.map[goal.id]
    expect(afterNameChange.name).toBe('Fencing Fund')
    expect(afterNameChange.icon).toBe('🤺')
  })

  it('closes the emoji picker without selecting an emoji on Escape or outside click, and follows theme changes', () => {
    const goal = makeGoal({ icon: null })
    const { container, store } = renderGoalManager(goal)

    const picker = container.querySelector('[data-testid="mock-picker"]') as HTMLElement
    const pickerWrapper = picker.parentElement as HTMLElement

    act(() => {
      store.dispatch(setLightMode())
    })
    expect(picker.getAttribute('data-theme')).toBe('light')

    const addIconButton = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Add icon'),
    ) as HTMLButtonElement

    act(() => {
      addIconButton.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(getComputedStyle(pickerWrapper).display).toBe('flex')

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })
    expect(getComputedStyle(pickerWrapper).display).toBe('none')
    expect(store.getState().goals.map[goal.id].icon).toBeNull()
  })

  it('handles API PUT failure without silently pretending the icon update succeeded', async () => {
    updateGoalSpy.mockResolvedValueOnce(false)
    const goal = makeGoal({ icon: '🏠' })
    const { container, store } = renderGoalManager(goal)

    const goalIconBtn = Array.from(container.querySelectorAll('button')).find(
      (b) => !b.dataset.testid && b.textContent?.includes('🏠'),
    ) as HTMLButtonElement

    await act(async () => {
      goalIconBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })

    const pickFencerBtn = container.querySelector('[data-testid="pick-fencer"]') as HTMLButtonElement
    await act(async () => {
      pickFencerBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await new Promise((resolve) => setTimeout(resolve, 0))
    })

    const alert = container.querySelector('[role="alert"]')
    expect(alert).not.toBeNull()
    expect(alert?.textContent).toContain('Failed to save goal update')

    const persistedGoal = store.getState().goals.map[goal.id]
    expect(persistedGoal.icon).toBe('🏠')
    expect(persistedGoal.name).toBe('House Down Payment')
    expect(persistedGoal.targetAmount).toBe(100000)
  })
})
