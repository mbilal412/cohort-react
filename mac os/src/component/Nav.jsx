import React from 'react'
import './Nav.scss'
import Date from './DateTime'

const Nav = () => {
    return (
        <div className='nav'>
            <div className="left">
                <ul>
                    <li>
                        <a href="">
                            <img src="/nav-icons/apple.svg" alt="" />
                        </a>
                    </li>
                    <li>
                        <a className='profile' href="/profile">Muhammad Bilal</a>
                    </li>
                    <li>
                        <a href='#'>File</a>
                    </li>
                    <li>
                        <a href='#'>Window</a>
                    </li>
                    <li>
                        <a href='#'>Terminal</a>
                    </li>
                </ul>
            </div>
            <div className="right">
                <ul>
                    <li>
                        <a href=""><img src="/nav-icons/wifi.svg" alt="" /></a>
                    </li>
                    <li>
                        <Date/>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Nav