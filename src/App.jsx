import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  return (
    <div className="container">
      <div className="header">BRYAN OLIVER GALANG</div>
      <div className="content">
        <div className="content1">
          <div className="left">
            <div className="hr">Hero</div>
            <div className="sb">Side Bar</div>
          </div>
          <div className="right">
            <div className="mc">Main Content</div>
            <div className="ec">Extra Content</div>
          </div>
        </div>
        <div className="content2">
          <div className="ri">Related Images</div>
          <div className="rp">Related Posts</div>
        </div>
      </div>
      <div className="footer">C-PCIT9 IT3A</div>
    </div>
  )
}

export default App
