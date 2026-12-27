import { createRoot } from 'react-dom/client'
import '@fontsource-variable/assistant'
import App from './App'
import './workshop.css'

const variant = new URLSearchParams(location.search).get('hero')
const hero = variant === 'horizon' || variant === 'portrait' || variant === 'sunrise' || variant === 'compare'
  ? variant : 'wash'

createRoot(document.getElementById('root')!).render(<App hero={hero} />)
