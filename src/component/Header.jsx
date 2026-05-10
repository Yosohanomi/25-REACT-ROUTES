import { NavLink } from "react-router";

function Header() {
    return  (
        <nav>
            <ul>
                <li>
                    <NavLink to={"/about"}>About</NavLink>
                    <NavLink to={"/contacs"}>Contacts</NavLink>
                    <NavLink to={"/"}>Home</NavLink>
                </li>
            </ul>
        </nav>
    )
}