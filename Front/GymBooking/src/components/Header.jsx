import React from 'react'
import '../styles/Components/Header.scss';

export const Header = ( {title1, title2}) => {
  return (
    <>
        <header className='header'>
          <div className="container">
            <div className='header-content'>
                <h1><span>{title1}</span><br/>{title2}</h1>
            </div>
          </div>
        </header>
    </>
  )

}

export default Header