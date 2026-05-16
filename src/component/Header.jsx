import { NavLink } from "react-router";
import { routes } from "../routes/routes";

function Header() {
    const childrenRoutes = routes[0]?.children;
    const filteredList = childrenRoutes.filter((route => route.meta.inMenu))
    return  (
        <nav>
            <ul>
                {filteredList?.map((el, index) => (
                    <li key={index}>
                        <NavLink to={el.path}>{el.meta.name}</NavLink>
                    </li>
                ))}
                {/* <li>
                    <NavLink to={"/about"}>About</NavLink>
                </li>
                <li><NavLink to={"/contacs"}>Contacts</NavLink></li>
                <li><NavLink to={"/"}>Home</NavLink></li> */}
            </ul>
        </nav>
    )
}

export default Header