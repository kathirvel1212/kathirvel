import Footer from "./components/Footer"
import Header from "./components/Header"
import Usestate from "./hooks/UseState"
import Navbar from"./components/Navbar";
import{Routes,Route} from"react-router-dom"
import Home from "./components/Home";
import About from "./components/page/About";
import { Link } from "react-router-dom";
const App=()=>{
  return(
    <>
    <Navbar/>
    <Routes>
     <Route path="/" element={<Home name="kathir" dept="CSE"/>}/>
     <Route path="/about" element={<About/>}/>
     <Route path="/service" element={<Service/>}/>
     <Route path="/contact" element={<Contact/>}/>
    </Routes>
    </>
  )
}
export default App;
