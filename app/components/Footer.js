"use client"
import React from 'react'
import "./Footerstyle.css"

function Footer() {
  return (
    <div className='footer'>
      <div className='top'>
          <div>
            <h1>SANCHARA</h1>
            <p>Choose your favourite Destiny.</p>
          </div>
          <div>
            <p>
            © 2025 SANCHARA
            </p>
            </div>
          <div>
            <a href='/'>
            <i className='fa-brands fa-facebook-square'></i>
            </a>
            <a href='/'>
            <i className='fa-brands fa-instagram-square'></i>
            </a>
            <a href='/'>
            <i className='fa-brands fa-twitter-square'></i>
            </a>
          </div>
      </div>
    </div>
  )
}

export default Footer
