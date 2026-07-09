import { Outlet } from "react-router-dom"
import Footer from "../componenets/Footer"
import Header from "../componenets/Header"
import FetchItems from "../componenets/FetchItems"
import { useSelector } from "react-redux"
import LoadingSpinner from "../componenets/LoadingSpinner"



function App() {

   const fetchStatus = useSelector((store) => store.fetchStatus);
   console.log("App fetchStatus", fetchStatus);

  return (
    <>
     <Header></Header>
     <FetchItems></FetchItems>
     {fetchStatus.currentlyFetching ? <LoadingSpinner/> : <Outlet/>}
     
    
    <Footer></Footer>
    </>
  )
}

export default App
