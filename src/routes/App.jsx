import { Outlet } from "react-router-dom"
import Footer from "../componenets/Footer"
import Header from "../componenets/Header"




function App() {

  
  

  return (
    <>
     <Header></Header>
     <Outlet/>
    
   
    <Footer></Footer>
    </>
  )
}

export default App
