import React from 'react'
import Container from '@mui/material/Container';
import MainContent from './components/MainContent'

const App = () => {
  return (
    <div style={{display:"flex", justifyContent:"center",width:"100%", backgroundColor:"gray" ,alignItems:"center" , color:"white" , height:"100vh" }}>
  <Container maxWidth="xl">

      <MainContent />
     
      </Container>
    </div>
  )
}

export default App 