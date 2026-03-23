import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ToggleBox from './components/ToggleBox/ToggleBox'
import AsyncCounter from './components/AsyncCounter/AsyncCounter'
import './App.css'

function App() {

  return (
    <BrowserRouter>
      <nav className='p-4 flex gap-4 bg-gray-800 text-white'>
        <Link to="/">Toggle</Link>
        <Link to="/counter">Conter</Link>
      </nav>
      <Routes>
        <Route path="/" element= {<ToggleBox />} />
        <Route path="/counter" element= {<AsyncCounter />} />
      </Routes> 
    </BrowserRouter>
  )
}

export default App
