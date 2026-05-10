import { Routes } from "react-router"
import Home from "./pages/Home"
import About from "./pages/About"
import Contacts from "./pages/Contacts"
import { Route } from "react-router"
import Page404 from "./pages/Page404"

function App() {
    return (
        <Routes>
            <Route path="/" element={Home}/>
            <Route path="/about" element={About}/>
            <Route path="/contacs" element={Contacts}/>
            <Route path="*" element={Page404}/>
        </Routes>
    )
}
export default App