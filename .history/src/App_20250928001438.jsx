import React from 'react'
import Container from '@mui/material/Container';
import MainContent from './MainContent'

const App = () => {
  return (
     <Container maxWidth="lg">
    <div style={{display:"flex", justifyContent:"center",width:"100%", }}>
 

      <MainContent />
     
    </div>
     </Container>
  )
}

export default App 