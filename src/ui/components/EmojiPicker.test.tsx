import { configureStore } from '@reduxjs/toolkit'
import { BaseEmoji } from 'emoji-mart'
import React from 'react'
import ReactDOM from 'react-dom'
import { act } from 'react-dom/test-utils'
import { Provider } from 'react-redux'
import goalsReducer from '../../store/goalsSlice'
import modalReducer from '../../store/modalSlice'
import themeReducer, { setLightMode } from '../../store/themeSlice'
import userReducer from '../../store/userSlice'
import EmojiPicker from './EmojiPicker'

const mockPickerProps: Array<Record<string, unknown>> = []

jest.mock('emoji-mart', () => ({
  Picker: (props: {
    theme: string
    color: string
    showPreview: boolean
    showSkinTones: boolean
    onClick: (emojiArg: BaseEmoji, eventArg: React.MouseEvent) => void
  }) => {
    mockPickerProps.push(props)
    return (
      <div
        data-testid="mock-emoji-picker"
        data-theme={String(props.theme)}
        data-color={String(props.color)}
      >
        <button
          type="button"
          onClick={(e) => {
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
          }}
        >
          Pick Fencer
        </button>
      </div>
    )
  },
}))

describe('EmojiPicker', () => {
  beforeEach(() => {
    mockPickerProps.length = 0
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('passes Redux theme and required options to emoji-mart Picker', () => {
    const store = configureStore({
      reducer: {
        goals: goalsReducer,
        modal: modalReducer,
        theme: themeReducer,
        user: userReducer,
      },
    })

    const onClick = jest.fn<void, [BaseEmoji, React.MouseEvent]>()
    const container = document.createElement('div')
    document.body.appendChild(container)

    act(() => {
      ReactDOM.render(
        <Provider store={store}>
          <EmojiPicker onClick={onClick} />
        </Provider>,
        container,
      )
    })

    expect(mockPickerProps[mockPickerProps.length - 1]).toMatchObject({
      theme: 'dark',
      showPreview: false,
      showSkinTones: false,
      color: 'primary',
      onClick,
    })

    act(() => {
      store.dispatch(setLightMode())
    })

    expect(mockPickerProps[mockPickerProps.length - 1]).toMatchObject({
      theme: 'light',
      showPreview: false,
      showSkinTones: false,
      color: 'primary',
    })

    const button = container.querySelector('button') as HTMLButtonElement
    act(() => {
      button.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onClick.mock.calls[0][0].native).toBe('🤺')
  })
})
