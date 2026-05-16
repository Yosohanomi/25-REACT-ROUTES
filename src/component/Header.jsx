import { NavLink } from "react-router";

function Header() {
    return  (
        <nav>
            <ul>
                <li>
                    <NavLink to={"/about"}>About</NavLink>
                </li>
                <li><NavLink to={"/contacs"}>Contacts</NavLink></li>
                <li><NavLink to={"/"}>Home</NavLink></li>
            </ul>
        </nav>
    )
}

export default Header