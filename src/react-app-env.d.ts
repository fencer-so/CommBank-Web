/// <reference types="react-scripts" />
declare module 'emoji-mart' {
  export interface BaseEmoji {
    native?: string
    [key: string]: unknown
  }
  export const Picker: any
}

declare module 'emoji-mart/css/emoji-mart.css'