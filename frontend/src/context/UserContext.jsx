// frontend/src/context/UserContext.jsx
import { createContext, useState } from 'react';

// Crear el contexto del usuario
export const UserContext = createContext();

// Provider global que envuelve toda la app
export function UserProvider({ children }) {
    const [user, setUser] = useState({ name: "Usuario invitado" });

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    );
}
