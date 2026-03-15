import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='app-layout'>

      <aside className='seen-already'>
          <h1>What Have you seen so far?</h1>
      </aside>

      <main className='main-content'>
        <h1>Welcome to the Nasa API App</h1>
        <h2>Discover the different space that exist</h2>
        <h3>🚀🪐🌕🌑☄️🛸👨‍🚀</h3>
        <button className='discover-button'>Discover</button>
      </main>

      <aside className='ban-list'>
          <h1>Ban List</h1>
          <h2>Select an attribute in your listing to ban it</h2>
      </aside>
      
    </div>
  )
}

export default App
