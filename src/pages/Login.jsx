import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import z from "zod";

export default function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const navigate = useNavigate();

    const LiberarLogin = () => {
        const schema = z.object({
            email: z.string().email(),
            senha: z.string().min(6)
        });

        const result = schema.safeParse({
            email: email,
            senha: senha
        });

        if (!result.success) {
            return alert("Preencha os campos corretamente");
        }

        navigate("/home");
    }

    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <input type="text" id="email" placeholder="Usuário" className="border border-gray-300 rounded px-4 py-2 mb-4" value={email} onChange={(e) => setEmail(e.target.value)} required/>
            <input type="password" id="senha" placeholder="Senha" className="border border-gray-300 rounded px-4 py-2 mb-4" value={senha} onChange={(e) => setSenha(e.target.value)} required/>
            <button onClick={() => LiberarLogin()} className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-600">Entrar</button>
        </div>
    )
}