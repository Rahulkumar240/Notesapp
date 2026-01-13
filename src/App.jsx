import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Content from './components/Content'

const App = () => {
  return (
    <div className='min-h-screen w-screen text-white bg-gradient-to-br from-[#0f172a] to-[#020617]'>
      <div className='justify-between flex flex-col'>
        <Header />
        <Content />
        <Footer />
      </div>
    </div>
  )
}

export default App