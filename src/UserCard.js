import axios from "axios";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const UserCard = () => {
    const { id } = useParams();

    const [user, setUser] = useState(null);
    const [isPending, setIsPending] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((response) => {
                setUser(response.data);
                setIsPending(false);
            })
            .catch((error) => {
                console.log(error);
                setError(error.message);
                setIsPending(false);
            })
    }, [id]);

    return (
        <div className="user">
            <div className="user-details">
                {isPending && <div>Loading...</div>}
                {error && <div>{error}</div>}
                {user && (
                    <article>
                        <h2>{user.name}</h2>
                        <p>Username: {user.username}</p>
                        <p>Email: {user.email}</p>
                        <p>Phone: {user.phone}</p>
                        <p>Website: {user.website}</p>
                        <p>Company: {user.company.name}</p>
                        <p>Address: {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}</p>
                    </article>
                )}
            </div>
        </div>
    );
}

export default UserCard;