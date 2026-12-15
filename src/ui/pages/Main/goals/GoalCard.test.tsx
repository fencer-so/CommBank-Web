import { configureStore } from '@reduxjs/toolkit'
import React from 'react'
import ReactDOM from 'react-dom'
import { act } from 'react-dom/test-utils'
import { Provider } from 'react-redux'
import { ThemeProvider } from 'styled-components'
import { Goal } from '../../../../api/types'
import goalsReducer from '../../../../store/goalsSlice'
import modalReducer from '../../../../store/modalSlice'
import themeReducer from '../../../../store/themeSlice'
import userReducer from '../../../../store/userSlice'
import { DarkTheme } from '../../../components/Theme'
import GoalCard from './GoalCard'

const createGoal = (overrides: Partial<Goal> = {}): Goal => ({
  id: 'goal-1',
  name: 'House Down Payment',
  targetAmount: 100000,
  balance: 73501.82,
  targetDate: '2025-01-08T00:00:00.000Z' as unknown as Date,
  created: '2022-06-11T00:00:00.000Z' as unknown as Date,
  accountId: 'account-1',
  transactionIds: [],
  tagIds: [],
  ...overrides,
})

function renderGoalCard(goal: Goal) {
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
          <GoalCard id={goal.id} />
        </ThemeProvider>
      </Provider>,
      container,
    )
  })

  return { container, store }
}

describe('GoalCard', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('displays the goal emoji prominently when icon is provided', () => {
    const goal = createGoal({ icon: '🏠' })
    const { container } = renderGoalCard(goal)

    expect(container.textContent).toContain('$100000')
    expect(container.textContent).toContain('🏠')
    expect(container.querySelector('[data-testid="goal-icon-fallback"]')).toBeNull()
  })

  it('renders a sensible fallback when icon is missing or null', () => {
    const goalWithoutIcon = createGoal({ icon: undefined })
    const { container: c1 } = renderGoalCard(goalWithoutIcon)
    expect(c1.querySelector('[data-testid="goal-icon-fallback"]')).not.toBeNull()

    const goalWithNullIcon = createGoal({ id: 'goal-2', icon: null })
    const { container: c2 } = renderGoalCard(goalWithNullIcon)
    expect(c2.querySelector('[data-testid="goal-icon-fallback"]')).not.toBeNull()

    const goalWithBlankIcon = createGoal({ id: 'goal-3', icon: '   ' })
    const { container: c3 } = renderGoalCard(goalWithBlankIcon)
    expect(c3.querySelector('[data-testid="goal-icon-fallback"]')).not.toBeNull()
  })

  it('opens the goal modal when clicked', () => {
    const goal = createGoal({ icon: '🤺' })
    const { container, store } = renderGoalCard(goal)

    const card = container.firstElementChild as HTMLElement
    act(() => {
      card.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })

    expect(store.getState().modal.isOpen).toBe(true)
    expect(store.getState().modal.type).toBe('Goal')
    expect(store.getState().modal.content).toEqual(goal)
  })
})
