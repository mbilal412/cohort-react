import React from 'react'
import './terminal.scss'
import ConsoleTerminal from 'react-console-emulator'
import MacWindows from './MacWindows'

const Terminal = ({windowState, setWindowState, windowName}) => {
    const commands = {
        help: {
            description: 'Show available commands',
            fn: () => `
AVAILABLE COMMANDS:
  1. help      => Show this help message
  2. about     => About this project
  3. skills    => View my skills
  4. projects  => View my projects
  5. contact   => Get contact information
  6. clear     => Clear the terminal
      `
        },
        about: {
            description: 'About this project',
            fn: () => 'Hi! I\'m Muhammad Bilal. This is my portfolio website built with React and Vite.'
        },
        skills: {
            description: 'View my skills',
            fn: () => `
My Skills:
  Frontend:  React, JavaScript, HTML, CSS, SCSS
  Backend:   Node.js, Express
  Tools:     Git, VS Code, npm
      `
        },
        projects: {
            description: 'View my projects',
            fn: () => `
Projects:
  1. Portfolio Website (This one!)
  2. E-commerce App
  3. Task Manager
  4. Chat Application
      `
        },
        contact: {
            description: 'Get contact information',
            fn: () => `
Contact Information:
  Email:    your-email@example.com
  GitHub:   github.com/yourprofile
  LinkedIn: linkedin.com/in/yourprofile
      `
        },
        clear: {
            description: 'Clear the terminal',
            fn: () => ''
        }
    }

    const welcomeMessage = `

Welcome to My Interactive Terminal!       

 -- Type 'help' to see available commands
 -- Type 'about' to learn more about me
 -- Type 'skills' to see my technical skills
 -- Type 'projects' to view my work
 -- Type 'contact' for my contact information
  `

    return (
        <MacWindows x='110' y= '120' windowName={windowName} setWindowState={setWindowState} windowState={windowState}>
            <div className='terminal'>
                <ConsoleTerminal
                    commands={commands}
                    welcomeMessage={welcomeMessage}
                    promptLabel={'visitor@portfolio:~$ '}
                    noDefaults={true}
                />
            </div>
        </MacWindows>
    )
}

export default Terminal