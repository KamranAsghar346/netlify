import React, { useState } from 'react'
import UserForm from './components/UserForm'
import './App.css'

function App() {
  const handleSubmit = (formData) => {
    // Static form submission - just log the data
    console.log('Form submitted with data:', formData)
    alert('Form submitted successfully! Check console for data.')
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">User Information Form</h1>
        <p className="subtitle">Please fill in your details below</p>
        <UserForm onSubmit={handleSubmit} />
      </div>
    </div>
  )
}

export default App

