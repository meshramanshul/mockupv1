import React from 'react'
import ReactDOM from 'react-dom/client'
import { SmcProvider, setAppElement } from '@stagwell-marketing-cloud/smc-components'
import App from './App.tsx'
import './index.css'
// Import SMC Components CSS
import '@stagwell-marketing-cloud/smc-components/dist/index.css'
// Import SMC theme (using classic theme - can be changed to quest/prophet/unicepta)
import '@stagwell-marketing-cloud/smc-components/dist/themes/classic.css'

// Set app element for accessibility (required for modals)
setAppElement('#root')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SmcProvider includeGlobals>
      <App />
    </SmcProvider>
  </React.StrictMode>,
)

