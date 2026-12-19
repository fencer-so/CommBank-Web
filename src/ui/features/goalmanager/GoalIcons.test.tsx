import React from 'react'
import ReactDOM from 'react-dom'
import { act } from 'react-dom/test-utils'
import { Provider } from 'react-redux'
import { ThemeProvider } from 'styled-components'
import * as apiLib from '../../../api/lib'
import { Goal } from '../../../api/types'
import { createGoal, selectGoalsMap } from '../../../store/goalsSlice'
import { store } from '../../../store/store'
import { setDarkMode, setLightMode } from '../../../store/themeSlice'
import { DarkTheme, LightTheme } from '../../components/Theme'
import GoalCard from '../../pages/Main/goals/GoalCard'
import { GoalManager } from './GoalManager'

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  const jest: any
  const describe: (name: string, fn: () => void) => void
  const beforeEach: (fn: () => void) => void
  const afterEach: (fn: () => void) => void
  const it: (name: string, fn: () => void) => void
  const expect: any
}

function mountWithProviders(ui: React.ReactElement, container: HTMLElement, mode: 'light' | 'dark' = 'dark') {
  // eslint-disable-next-line testing-library/no-unnecessary-act
  act(() => {
    store.dispatch(mode === 'light' ? setLightMode() : setDarkMode())
    ReactDOM.render(
      <Provider store={store}>
        <ThemeProvider theme={mode === 'light' ? LightTheme : DarkTheme}>{ui}</ThemeProvider>
      </Provider>,
      container
    )
  })
}

describe('Goal Icon & EmojiPicker Flow (TASK-2)', () => {
  let container: HTMLDivElement

  let updateGoalSpy: any

  beforeEach(() => {
    updateGoalSpy = jest.spyOn(apiLib, 'updateGoal').mockResolvedValue(true)
    container = document.createElement('div')
    document.body.appendChild(container)
  })

  afterEach(() => {
    jest.restoreAllMocks()
    ReactDOM.unmountComponentAtNode(container)
    container.remove()
  })

  const sampleGoal: Goal = {
    id: 'goal-test-1',
    name: 'House Down Payment',
    targetAmount: 100000,
    balance: 25000,
    targetDate: '2027-01-01T00:00:00Z' as unknown as Date,
    created: '2026-01-01T00:00:00Z' as unknown as Date,
    accountId: 'acc-1',
    transactionIds: [],
    tagIds: [],
    icon: null,
  }

  it('supports adding, displaying, and changing goal icons in GoalManager and GoalCard without propagating clicks', async () => {
    act(() => {
      store.dispatch(createGoal(sampleGoal))
    })

    const parentClickSpy = jest.fn()

    mountWithProviders(
      <div onClick={parentClickSpy}>
        <GoalCard id={sampleGoal.id} />
        <GoalManager goal={sampleGoal} />
      </div>,
      container,
      'dark'
    )

    // TEST 1 & 2: Goal without icon renders card & shows "Add icon" button
    expect(container.textContent).toContain('$100000')
    expect(container.textContent).toContain('Add icon')

    const addIconBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Add icon')
    )
    expect(addIconBtn).toBeDefined()

    // TEST 3 & 9: Clicking Add icon opens picker and stops propagation
    act(() => {
      addIconBtn!.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(parentClickSpy).not.toHaveBeenCalled()

    const pickerEl = container.querySelector('.emoji-mart')
    expect(pickerEl).not.toBeNull()
    expect(pickerEl!.classList.contains('emoji-mart-dark')).toBe(true)

    // TEST 4, 5, 6, 9: Selecting an emoji updates GoalManager, GoalCard, Redux store, and closes picker
    const emojiButtons = container.querySelectorAll('.emoji-mart-emoji')
    expect(emojiButtons.length).toBeGreaterThan(1)

    act(() => {
      emojiButtons[0].dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    await Promise.resolve()

    const firstEmojiChar = selectGoalsMap(store.getState())[sampleGoal.id].icon
    expect(firstEmojiChar).toBeTruthy()
    expect(parentClickSpy).not.toHaveBeenCalled()
    expect(updateGoalSpy).toHaveBeenCalledWith(
      sampleGoal.id,
      expect.objectContaining({
        id: sampleGoal.id,
        name: sampleGoal.name,
        targetAmount: sampleGoal.targetAmount,
        icon: firstEmojiChar,
      })
    )

    const headingsAfterFirstPick = Array.from(container.querySelectorAll('h1')).map((h) => h.textContent)
    expect(headingsAfterFirstPick.filter((t) => t === firstEmojiChar).length).toBe(2)

    // Picker container should now be hidden (display: none)
    const pickerWrapper = pickerEl!.parentElement!
    expect(window.getComputedStyle(pickerWrapper).display).toBe('none')

    // TEST 7 & 8: Clicking existing GoalIcon re-opens picker and selecting a second emoji updates icon
    const goalIconHeading = Array.from(container.querySelectorAll('button h1')).find(
      (h) => h.textContent === firstEmojiChar
    )
    expect(goalIconHeading).toBeDefined()

    act(() => {
      goalIconHeading!.closest('button')!.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(window.getComputedStyle(pickerWrapper).display).toBe('flex')

    act(() => {
      emojiButtons[1].dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    const secondEmojiChar = selectGoalsMap(store.getState())[sampleGoal.id].icon
    expect(secondEmojiChar).toBeTruthy()
    expect(secondEmojiChar).not.toBe(firstEmojiChar)
    expect(window.getComputedStyle(pickerWrapper).display).toBe('none')

    const headingsAfterSecondPick = Array.from(container.querySelectorAll('h1')).map((h) => h.textContent)
    expect(headingsAfterSecondPick.filter((t) => t === secondEmojiChar).length).toBe(2)

    // TEST 11: Editing goal name preserves selected icon
    const nameInput = container.querySelector('input')!
    act(() => {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')!.set!
      setter.call(nameInput, 'Updated Goal Name')
      nameInput.dispatchEvent(new Event('input', { bubbles: true }))
    })
    expect(selectGoalsMap(store.getState())[sampleGoal.id].icon).toBe(secondEmojiChar)

    // TEST 10: Light theme switches EmojiPicker to light mode
    mountWithProviders(<GoalManager goal={selectGoalsMap(store.getState())[sampleGoal.id]} />, container, 'light')
    expect(container.querySelector('.emoji-mart')?.classList.contains('emoji-mart-light')).toBe(true)
  })

  it('shows an error alert if updateGoal API request fails', async () => {
    updateGoalSpy.mockResolvedValueOnce(false)

    act(() => {
      store.dispatch(createGoal(sampleGoal))
    })

    mountWithProviders(<GoalManager goal={sampleGoal} />, container, 'dark')

    const addIconBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Add icon')
    )
    act(() => {
      addIconBtn!.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })

    const emojiButtons = container.querySelectorAll('.emoji-mart-emoji')
    // eslint-disable-next-line testing-library/no-unnecessary-act
    await act(async () => {
      emojiButtons[0].dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await Promise.resolve()
    })

    const alertEl = container.querySelector('[role="alert"]')
    expect(alertEl).not.toBeNull()
    expect(alertEl!.textContent).toContain('Failed to save icon')
  })
})
