import { 
  StrictMode 
} from 'react'

import { 
  createRoot 
} from 'react-dom/client'

import { 
  RouterProvider 
} from 'react-router-dom';

// import '@fontsource-variable/fredoka';
// import '@fontsource-variable/onest';
// import '@fontsource-variable/funnel-sans';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/unbounded';
import '@fontsource-variable/syne';

import '@/index.css'
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
