import React, { useState } from "react";
import { Navigate } from "react-router-dom";

function Connexion(props) {
    const [pseudo, setPseudo] = useState('');
    const [goChat, setGoChat] = useState(false);

    const handleChange = (event) => {
        const pseudo = event.target.value;
        setPseudo(pseudo);
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        setGoChat(true);
    }

    if(goChat) {
        return <Navigate to={`/pseudo/${pseudo}`} />
    }

    return (
        <div className="connexionBox">
            <form className="connexion" onSubmit={handleSubmit}>
                <input 
                    value={pseudo}
                    placeholder="Pseudo"
                    onChange={handleChange}
                    type={"text"}
                    required
                />
                <button type={"submit"}>Go</button>
            </form>
        </div>
    );
}

export default Connexion;