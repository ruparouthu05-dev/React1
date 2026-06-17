import './App.css'
import CustomCarousel from './Components/CustomCorousel'
import CustomNavbar from './Components/CustomNavbar'
import { Footer } from './Components/Footer'
import { Header } from './Components/Header'
import { Home } from './Components/Home'
import { Navbar } from './Components/Navbar'
import Products from './Components/Products'
import { MainLayout } from './Layout/MainLayout'
import { Loading } from './Loader/Loading'

function App() {

  return (
    <>
    {/*<Loading/> */}
    {/*<MainLayout/> */}
    <CustomNavbar />
    <CustomCarousel/>
    <Home/>
    <Products/>
    </>
  )
}

export default App
