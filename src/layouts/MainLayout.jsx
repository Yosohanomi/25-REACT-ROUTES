import { Outlet } from "react-router";
import Header from "../component/Header";

export default function MainLayout() {
  return (
    <>
    <Header/>
    <main>
        <Outlet/>
    </main>
    <footer>
    MainLayout footer
    </footer>
    
    </>
    

  )
}
