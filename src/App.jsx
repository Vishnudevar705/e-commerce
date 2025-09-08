
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Cards from './components/Cards'
import CardsDetails from './components/CardsDetails'

function App() {

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Cards/>}></Route>
        <Route path='/cart/:id' element={<CardsDetails/>}></Route>

      </Routes>
    </>
  )
}

export default App
