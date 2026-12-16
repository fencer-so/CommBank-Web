
import React from 'react'
import { Picker, EmojiData } from 'emoji-mart'
import 'emoji-mart/css/emoji-mart.css'

type Props = {
  onSelect: (emoji: EmojiData) => void
}

export default function EmojiPicker(props: Props) {
  return (
    <Picker
      onSelect={props.onSelect}
      title="Choose a goal icon"
      emoji="point_up"
      theme="light"
      perLine={7}
      emojiSize={24}
      showPreview={false}
      showSkinTones={false}
      native
    />
  )
}
