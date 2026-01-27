import React from 'react'
import './Dock.scss'

const Dock = ({ windowState, setWindowState }) => {
    function openGmail(to, subject = "", body = "") {
        const url = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(url, "_blank");
    }

    return (
        <div className='dock'>
            <div onClick={() => { setWindowState({ ...windowState, github: true }) }}
                className="icon github">
                <img src="/dock-icons/github.svg" alt="" />
            </div>

            <div onClick={() => { window.open("https://www.linkedin.com/in/muhammad-bilal-193278249/", "_blank") }}
                className="icon link">
                <img src="/dock-icons/link.svg" alt="" />
            </div>
            <div onClick={() => openGmail("mbilal412004@gmail.com")}
                className="icon mail">
                <img src="/dock-icons/mail.svg" alt="" />
            </div>
            <div onClick={() => { window.open("https://calendar.google.com/", "_blank") }}
                className="icon calendar">
                <img src="/dock-icons/calendar.svg" alt="" />
            </div>
            <div onClick={() => { setWindowState({ ...windowState, note: true }) }}
                className="icon note">
                <img src="/dock-icons/note.svg" alt="" />
            </div>
            <div onClick={() => { setWindowState({ ...windowState, terminal: true }) }}
                className="icon cli">
                <img src="/dock-icons/cli.svg" alt="" />
            </div>

        </div>
    )
}

export default Dock