import React from 'react'
import Container from '@mui/material/Container';
import MainContent from './MainContent'

const App = () => {
  return (
    <div style={{display:"flex", justifyContent:"center",width:"100%", }}>
  <Container maxWidth="">

      <MainContent />
      </Container>
    </div>
  )
}

export default App 