import React from 'react'
import { useState,useContext,createContext } from 'react'



const ThemeContext = createContext<string>('light')

function Bg() {
    const [theme, setTheme] = React.useState<string>('light')
    if (theme === 'light') {
        document.body.style.backgroundColor = 'white'
    } else {
        document.body.style.backgroundColor = 'black'
    }
    
    
    
 return ( 
    <button style={{margin: '20px', padding: '10px',borderRadius: '15px',boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'}} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      {theme === 'light' ? 'Dark' : 'Light'}
    </button> 
    
        
   
       
        
 )
}

export default Bg