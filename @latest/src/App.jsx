import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <browserRouter>
  <Router>
    <Route path="/" element={<home/>} />
    <Route path="/"services={<sevices/>} />
    <Route path="/" contact={<contact/>} />
    <Route path="*" element={ <page not found /> } />
  </Router>
  </browserRouter>
    </>
  )
}

export default App
