import { useAuth } from "../context/AuthContext";

export default function Dashboard() {

    const { user, logout } = useAuth();

    return (
        <main style={{ padding: "40px", color: "white" }}>

            <h1>Welcome, {user?.name}</h1>

            <p>{user?.email}</p>

            <button onClick={logout}>
                Logout
            </button>

        </main>
    );
}