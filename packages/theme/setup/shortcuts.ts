import type { NavOperations, ShortcutOptions } from '@slidev/types'
import { defineShortcutsSetup } from '@slidev/types'

export default defineShortcutsSetup((nav: NavOperations, base: ShortcutOptions[]) => {
  return [
    ...base,
    {
      key: 'home',
      fn: () => nav.goFirst(),
      autoRepeat: false,
    },
    {
      key: '0',
      fn: () => nav.goFirst(),
      autoRepeat: false,
    },
  ]
})
