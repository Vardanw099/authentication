import React from 'react'

export default function Header() {
  return (
    <div className='logo'>
          <div style={{backgroundColor:"#1677FF",width:24,height:24, borderRadius:"50%", display:"flex", justifyContent:"center",alignItems:"center"}}>
            <div style={{backgroundColor:"#ffffff",width:12,height:12, borderRadius:"50%"}}></div>
          </div>
          <p style={{fontWeight:"bold", fontSize:14, marginLeft:9}}>Company</p>
    </div>
  )
}
