import React from 'react'
import MainContent from './MainContent'

const App = () => {
  return (
    <div style={{display:"flex", justifyContent:"center",width:"100%", height:"100vh", alignItems:"center" ,backgroundColor:"red"}}>
  <Container maxWidth="sm">

      <MainContent />
      </Container>
    </div>
  )
}

export default App 