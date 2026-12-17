import { defineKatexSetup } from '@slidev/types'

export default defineKatexSetup(() => {
  return {
    macros: {
      '\\mbox': '\\text{#1}',
    },
  }
})
