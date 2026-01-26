import { useState, useEffect } from 'react';
function UserManagementApp() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [successMessage, setSuccessMessage] = useState(null);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }
                return response.json();
            })
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const newUser = {
            id: Date.now(),
            name: e.target.name.value,
            email: e.target.email.value,
            phone: e.target.phone.value
        };
        
        fetch("https://jsonplaceholder.typicode.com/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newUser),
        })
        .then((response) => response.json())
        .then((data) => {
            console.log("API Response:", data);
            
            setUsers((prevUsers) => [
                ...prevUsers,
                {
                    id: data.id || prevUsers.length + 1,
                    name: e.target.name.value,
                    email: e.target.email.value,
                    phone: e.target.phone.value,
                },
            ]);

            setSuccessMessage("User added successfully!");
            setName("");
            setEmail("");
            setPhone("");
        })
        .catch(() => {
            setError("Failed to add user");
        });
    }
    
    return (
        <div>
            <h1>User Management App</h1>

            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            
            {!loading && !error && users.length > 0 && (
                <table className="user-list">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <h3>Add New User</h3>
            {successMessage && (
                <p style={{ color: "green" }}>{successMessage}</p>
            )}
            <form onSubmit={handleSubmit} className="user-form">
                <input type="text" placeholder="Name" name="name" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="email" placeholder="Email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="text" placeholder="Phone" name="phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <button type="submit">Add</button>
            </form>
        </div>
    )
}

export default UserManagementApp;