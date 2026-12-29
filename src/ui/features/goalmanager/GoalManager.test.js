import React from 'react'
import ReactDOM from 'react-dom'
import { act, Simulate } from 'react-dom/test-utils'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import goals, { createGoal } from '../../../store/goalsSlice'
import theme from '../../../store/themeSlice'
import { GoalManager } from './GoalManager'
import { updateGoal } from '../../../api/lib'
jest.mock('../../../api/lib', () => ({ updateGoal: jest.fn() }))
jest.mock('../../components/DatePicker', () => () => null)
jest.mock('emoji-mart', () => ({
  Picker: ({ onClick, theme }) => (
    <div data-mode={theme}>
      {['🏠', '🤺'].map((native) => (
        <button key={native} onClick={(e) => onClick({ native }, e)}>
          {native}
        </button>
      ))}
    </div>
  ),
}))
test('adds and changes an icon without losing other fields', () => {
  const store = configureStore({ reducer: { goals, theme } })
  const goal = {
    id: '1',
    name: 'House',
    targetAmount: 100000,
    balance: 73501.82,
    created: '2022-06-11',
  }
  store.dispatch(createGoal(goal))
  const div = document.createElement('div')
  act(() => {
    ReactDOM.render(
      <Provider store={store}>
        <GoalManager goal={goal} />
      </Provider>,
      div,
    )
  })
  const click = (selector) =>
    act(() => {
      Simulate.click(div.querySelector(selector))
    })
  click('[aria-label="Add icon"]')
  click('[data-mode="dark"] button')
  expect(store.getState().goals.map['1'].icon).toBe('🏠')
  click('[aria-label="Change icon"]')
  click('[data-mode] button:last-child')
  expect(div.querySelector('[data-mode]')).toBeNull()
  act(() => {
    Simulate.change(div.querySelector('input'), { target: { value: 'Home' } })
  })
  const expected = { ...goal, name: 'Home', icon: '🤺' }
  expect(store.getState().goals.map['1']).toEqual(expected)
  expect(updateGoal).toHaveBeenLastCalledWith('1', expected)
  act(() => {
    ReactDOM.unmountComponentAtNode(div)
  })
})
