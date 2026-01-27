import { useState } from 'react'
import './App.scss';
import Dock from './component/Dock'
import Nav from './component/Nav'
import Github from './component/Windows/Github';
import Note from './component/Windows/Note';
import Terminal from './component/Windows/Terminal';

function App() {

  const [windowState, setWindowState] = useState({
    github: false,
    note: false,
    terminal: false
  }
  )
  return (
    <main>
      <Dock windowState={windowState} setWindowState={setWindowState} />
      <Nav />
      {windowState.github && < Github windowName='github' windowState={windowState} setWindowState={setWindowState} />}

      {windowState.note && <Note windowName='note' windowState={windowState} setWindowState={setWindowState} />}

      {windowState.terminal && <Terminal windowName='terminal' windowState={windowState} setWindowState={setWindowState} />}
      
    </main>
  )
}

export default App
