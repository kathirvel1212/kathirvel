import Footer from "./components/Footer"
import Header from "./components/Header"
import Navbar from"./components/Navbar";
import{Routes,Route} from"react-router-dom"
import Home from "./components/Home";
import About from "./components/page/About";
import { Link } from "react-router-dom";
import Service from "./components/page/Service";
import UseState from "./hooks/UseState";
import Contact from "./components/page/Contact";
import UseEffect from "./components/page/UseEffect";
import Form from "./components/form";
const App=()=>{
  return(
    <>
    <Navbar/>
    <Routes>
     <Route path="/" element={<Home name="kathir" dept="CSE"/>}/>
     <Route path="/about" element={<About/>}/>
     <Route path="/service" element={<Service/>}/>
     <Route path="/contact" element={<Contact/>}/>
     <Route path="/useState" element={<UseState/>}/>
     <Route path="/useEffect" element={<UseEffect/>}/>
     <Route path="/form" element={<Form/>}/>
     </Routes>
    </>
  )
}
export default App;
