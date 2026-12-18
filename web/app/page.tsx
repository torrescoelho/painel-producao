"use client";

import { useEffect, useState } from "react";
import CartaoOrdem from "./CartaoOrdem";
import { Ordem } from "./types";
const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export default function Home() {

    const [ordens, setOrdens] = useState<Ordem[]>([]);
    const [aCarregar, setACarregar] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [peca, setPeca] = useState("");
    const [cliente, setCliente] = useState("");
    const [quantidade, setQuantidade] = useState(1);

    // 1. Ler as ordens quando a pagina abre
    useEffect(() => {
        fetch(`${API}/ordens`)
            .then((res) => {
                if (!res.ok) throw new Error(`Erro ${res.status}`);
                return res.json();
            })
            .then((dados: Ordem[]) => setOrdens(dados))
            .catch((e) => setErro(e.message))
            .finally(() => setACarregar(false));
    }, []);

    // 2. Criar uma ordem (POST)
    async function criar(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setErro(null);
        const res = await fetch(`${API}/ordens`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cliente, peca, quantidade }),
        });
        //if (!res.ok) return setErro(`Erro ao criar: ${res.status}`);
        if (!res.ok) {
            if (res.status === 422) {
                return setErro("Erro ao criar nova ordem, por favor preencha todos os campos.");
            }
            return setErro(`Erro ao criar: ${res.status}`);
        }
        const nova: Ordem = await res.json();
        setOrdens([...ordens, nova]);
        setPeca(""); setCliente(""); setQuantidade(1);
    }

    // 3. Avancar a fase (PATCH)
    async function avancar(id: number) {
        setErro(null);
        const res = await fetch(`${API}/ordens/${id}/avancar`, { method: "PATCH" });
        if (!res.ok) return setErro(`Erro ao avancar: ${res.status}`);
        const atualizada: Ordem = await res.json();
        setOrdens(ordens.map((o) => (o.id === id ? atualizada : o)));
    }

    // 4. Apagar uma ordem (DELETE)
    async function apagar(id: number) {
        setErro(null);
        const res = await fetch(`${API}/ordens/${id}`, { method: "DELETE" });
        if (!res.ok) return setErro(`Erro ao apagar: ${res.status}`);
        setOrdens(ordens.filter((o) => o.id !== id));
    }


    if (aCarregar) return <p>A carregar...</p>;
    const totalPecas = ordens.reduce((soma, o) => soma + o.quantidade, 0);
    const pecasEmCurso = ordens
        .filter((o) => o.fase !== "concluida")
        .reduce((soma, o) => soma + o.quantidade, 0);
    return (
        <main style={{ padding: 24, maxWidth: 600 }}>
            <h1>Ordens de producao</h1>
            <p>Total de peças: {totalPecas} · Em curso: {pecasEmCurso}</p>
            {erro && <p style={{ color: "red" }}>{erro}</p>}
            <form onSubmit={criar} style={{ marginBottom: 16 }}>

                <input placeholder="Cliente"
                    value={cliente}
                    onChange={(e) => setCliente(e.target.value)}
                    style={{ border: "1px solid #888", padding: 4, marginRight: 8 }}
                />

                <input placeholder="Peca"
                    value={peca}
                    onChange={(e) => setPeca(e.target.value)}
                    style={{ border: "1px solid #888", padding: 4, marginRight: 8 }}
                />

                <input type="number"
                    min={1}
                    value={quantidade}
                    onChange={(e) => setQuantidade(Number(e.target.value))}
                    style={{ border: "1px solid #888", padding: 4, marginRight: 8, width: 80 }}
                />

                <button type="submit" style={{ border: "1px solid #888", padding: "4px 10px", cursor: "pointer" }}>
                    Criar ordem
                </button>

            </form>
            {ordens.map((o) => (
                <CartaoOrdem key={o.id} ordem={o} aoAvancar={avancar} aoApagar={apagar} />
            ))}
        </main>
    );
}