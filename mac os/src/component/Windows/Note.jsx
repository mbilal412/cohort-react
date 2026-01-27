import React, { useEffectEvent } from 'react'
import './note.scss'
import { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import MacWindows from './MacWindows';

const Note = ({windowState, setWindowState, windowName}) => {
  const [markdown, setMarkdown] = useState(null)

  useEffect(() => {

    fetch('./note.txt')
      .then(res => res.text())
      .then(text => setMarkdown(text))

  }, [])


  return (
    <MacWindows width="45vw" height="75vh" windowName={windowName} setWindowState={setWindowState} windowState={windowState}>
      <div className='notes'>

        {markdown ? <SyntaxHighlighter language="typescript" style={atelierDuneDark}>{markdown}</SyntaxHighlighter> : <p>Loading...</p>}

      </div>
    </MacWindows>

  )
}

export default Note