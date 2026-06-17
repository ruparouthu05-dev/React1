import { Link } from "react-router-dom"

export const Header = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-primary">
                <div className="container-fluid">
                    <a className="navbar-brand text-light fs-4" href="#">Navbar</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <Link className="nav-link text-light fs-6" to={"/"} aria-current="page">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link text-light fs-6" to={"/about"}>About</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link text-light fs-6" to={"/products"}>Products</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link text-light fs-6" to={"/cart"}>Cart</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link text-light fs-6" to={"/contact"}>Contact</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}