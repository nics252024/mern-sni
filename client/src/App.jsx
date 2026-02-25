import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from './pages/Login'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        //conditional rendering of routes based on user authentication status
        <>
        
        </>
      </Routes>
    </BrowserRouter>
  )
}

export default App