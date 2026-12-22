import { defineShikiSetup } from '@slidev/types'

// Палитра IDLE: дети пишут код там, на экране должно быть то же самое.
const idle = {
  name: 'idle',
  type: 'light',
  colors: {
    'editor.background': '#ffffff',
    'editor.foreground': '#000000',
  },
  tokenColors: [
    {
      scope: [ 'comment', 'punctuation.definition.comment' ],
      settings: { foreground: '#DD0000' },
    },
    {
      scope: [ 'string', 'string.quoted', 'punctuation.definition.string',
               'constant.character.escape' ],
      settings: { foreground: '#00AA00' },
    },
    {
      scope: [ 'keyword', 'keyword.control', 'keyword.operator.logical',
               'storage.type', 'storage.modifier', 'keyword.control.import' ],
      settings: { foreground: '#FF7700' },
    },
    {
      scope: [ 'support.function', 'support.type', 'constant.language',
               'variable.language', 'support.function.builtin' ],
      settings: { foreground: '#900090' },
    },
    {
      scope: [ 'entity.name.function', 'entity.name.class', 'entity.name.type',
               'meta.function-call.generic' ],
      settings: { foreground: '#0000FF' },
    },
    {
      // всё остальное - обычный чёрный текст, как в редакторе
      scope: [ 'variable', 'constant.numeric', 'keyword.operator',
               'punctuation', 'meta' ],
      settings: { foreground: '#000000' },
    },
  ],
}

export default defineShikiSetup( () => ( {
  themes: { light: idle, dark: idle },
} ) )
