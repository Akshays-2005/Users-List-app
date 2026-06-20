import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Users = () => {

    const [users, setUsers] = useState(null);
    const [isPending, setIsPending] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then((response) => {
                setUsers(response.data);
                setIsPending(false);
            })
            .catch((error) => {
                console.log(error);
                setError(error.message);
                setIsPending(false);
            })
    }, []);

    return (
        <div className="users">
            {isPending && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {users && (
                <><h2>All Users</h2>
                    <ul>
                        <div className="user-list">
                            {users.map((user) => (
                                <div className="user-preview" key={user.id}>
                                    <Link to={`/user/${user.id}`}>
                                        <h2>{user.name}</h2>
                                        {/* <p>Email: {user.email}</p> */}
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </ul>
                </>
            )}
        </div>
    );
}

export default Users;