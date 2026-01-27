import React from 'react'
import './github.scss'
import githubData from '../../assets/github.json'
import MacWindows from './MacWindows'

const Github = ({ windowState, setWindowState, windowName }) => {

    const card = (elem) => {

        return (<div className="card">
            <img src={elem.image} alt="" />
            <div className="title">{elem.title}</div>
            <div className="desc">{elem.description}</div>
            <div className="tags">
                {(elem.tags).map((elem, idx) => {
                    return <p className='tag' key={idx}>{elem}</p>
                })}
            </div>
            <div className="links">
                <a href={elem.demoLink} className="repo-link">Repository</a>
                <a href={elem.repoLink} className="live-link">Live Link</a>
            </div>

        </div>);
    }


    return (
        <div className='github-window'>

            <MacWindows x='500' y='20' width="55vw" height="75vh" windowName={windowName} setWindowState={setWindowState} windowState={windowState} >
                <div className='all-cards'>
                    {githubData.map(elem => {
                        return card(elem)
                    })}
                </div>
            </MacWindows>
        </div>
    )
}

export default Github