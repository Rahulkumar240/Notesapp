import React from 'react'

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 text-white flex justify-between items-center px-5 py-7 font-semibold">
      <div>
        <h1>ⓒ Notes app</h1>
      </div>
      <div className="flex gap-4">
        <h1>Privacy</h1>
        <h1>Terms & Conditions</h1>
      </div>
    </footer>
  )
}

export default Footer
