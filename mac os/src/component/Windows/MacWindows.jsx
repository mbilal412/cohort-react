import React from 'react'
import { Rnd } from 'react-rnd'
import './MacWindows.scss'

const MacWindows = ({x= 200, y = 50, width = "35vw", height = "60vh",children, windowName, setWindowState, windowState}) => {
  console.log(windowName);
  
    return (
        <Rnd
            default={{
                width: width,
                height: height,
                x: x,
                y: y
            }}
        >
            <div className='window'>
                

                <div className="nav-window">
                    <div className="dots">
                        <div onClick={()=>{setWindowState({...windowState, [windowName]:false})}}
                         className="dot dot-red"></div>
                        <div className="dot dot-yellow"></div>
                        <div className="dot dot-green"></div>
                    </div>
                    <div className="title">muhammad bilal - zsh</div>
                </div>
                <div className='main-content'>
                    {children}
                </div>
            </div>
        </Rnd>
    )
}

export default MacWindows