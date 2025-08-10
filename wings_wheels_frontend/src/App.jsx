import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import ContactUsPage from './screens/ContactUsPage/ContactUsPage'


function App() {
  return (
    <Router>
      <Routes>
       
        <Route path="/contact" element={<ContactUsPage />} />
      
      </Routes>
    </Router>
  )
}

export default App