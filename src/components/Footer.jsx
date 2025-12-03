import React from 'react'
import "../styles/Footer.scss";

export default function Footer() {
  return (
    <div className='footer'>
      <div className='horizontal-line'></div>
      <div className='footer-section'>
        <img src="/cirms-footer.png" alt="cirms logo"/>
        <span>&copy; 2025 Campus Infrastructure Report and Maintenance System. All rights reserved</span>
      </div>
    </div>
  )
}
