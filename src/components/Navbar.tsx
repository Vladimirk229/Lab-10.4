import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

//=========================================

export default function Navbar() {
    const { isAuthenticated, login, logout } = useAuth();
    const navigate = useNavigate();

    //=========================================

    function handleLogin() {
        login();
        navigate("/admin");
    }

    function handleLogout() {
        logout();
        navigate("/blog");
    }

    //=========================================

    return (
        <nav style={styles.nav}>
            <div style={styles.left}>
                <Link to="/blog" style={styles.link}>Blog</Link>
                {isAuthenticated && <Link to="/admin" style={styles.link}>Admin</Link>}
            </div>
            <div>
                {!isAuthenticated ? (
                    <button onClick={handleLogin} style={styles.button}>Log In</button>
                ) : (
                    <button onClick={handleLogout} style={styles.button}>Log Out</button>
                )}
            </div>
        </nav>
    );
}

//=========================================

const styles: Record<string, React.CSSProperties> = {
    nav: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 16px",
        borderBottom: "1px solid #e5e7eb",
        marginBottom: 16
    },
    left: {
        display: "flex",
        gap: 12
    },
    link: {
        textDecoration: "none",
        color: "#1f2937",
        fontWeight: 600
    },
    button: {
        padding: "6px 12px",
        cursor: "pointer"
    }
};
