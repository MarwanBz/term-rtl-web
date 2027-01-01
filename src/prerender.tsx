import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

import { App } from '@/app'

/** The page as plain HTML, for search engines and for visitors without JavaScript. */
export const html = renderToString(
  <StrictMode>
    <App />
  </StrictMode>,
)
