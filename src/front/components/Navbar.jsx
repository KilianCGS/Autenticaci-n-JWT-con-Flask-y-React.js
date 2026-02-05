import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {
    const navigate = useNavigate();
    const token = sessionStorage.getItem("token");

    const logout = () => {
        sessionStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-light bg-light">
            <div className="container">
                <Link to="/">
                    <span className="navbar-brand mb-0 h1">
                        React Boilerplate
                    </span>
                </Link>

                <div className="ml-auto d-flex gap-2">

                    {!token ? (
                        <>
                            <Link to="/login">
                                <button className="btn btn-outline-primary">
                                    Login
                                </button>
                            </Link>

                            <Link to="/signup">
                                <button className="btn btn-outline-success">
                                    Signup
                                </button>
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link to="/private">
                                <button className="btn btn-outline-dark">
                                    Private
                                </button>
                            </Link>

                            <button
                                className="btn btn-outline-danger"
                                onClick={logout}
                            >
                                Logout
                            </button>
                        </>
                    )}

                </div>
            </div>
        </nav>
    );
};
