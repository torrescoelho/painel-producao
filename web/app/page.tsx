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
    const [ordemAApagar, setOrdemAApagar] = useState<number | null>(null); // estado para armazenar o ID da ordem a apagar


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
        if (!cliente.trim() || !peca.trim()) {
            return setErro("Erro ao criar nova ordem, por favor preencha todos os campos.");
        }
        if (quantidade < 1) {
            return setErro("Erro ao criar nova ordem: a quantidade tem de ser maior que 0.");
        }
        const res = await fetch(`${API}/ordens`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cliente, peca, quantidade }),
        });

        if (!res.ok) {
            if (res.status === 422) {
                return setErro("Erro ao criar nova ordem: verifique os dados (a quantidade tem de ser maior que 0).");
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
    // 5.Janela confirmação para apagar ordem
    async function confirmarApagar() {
        if (ordemAApagar === null) return; //se não houver ordem escolhida, não faz nada
        await apagar(ordemAApagar);
        setOrdemAApagar(null);
    }

    if (aCarregar) return <p>A carregar...</p>;
    const totalPecas = ordens.reduce((soma, o) => soma + o.quantidade, 0);
    const pecasEmCurso = ordens
        .filter((o) => o.fase !== "concluida")
        .reduce((soma, o) => soma + o.quantidade, 0);

    const camposVazios = !cliente.trim() || !peca.trim() || quantidade < 1;
    const classesCampo =
        "border border-gray-400 rounded-md px-2 py-1 mr-2 " +
        "focus:outline-none focus:ring-2 focus:ring-gray-300";

    return (
        <main style={{ padding: 24, maxWidth: 720 }}>
            <h1 className="text-3xl font-bold mb-2">Ordens de produção</h1>
            <p className="text-sm text-gray-600 mb-4 dark:text-gray-400 mb-4">Total de peças: {totalPecas} · Em curso: {pecasEmCurso}</p>
            {erro && <p className="text-sm text-red-600 mb-2">{erro}</p>}
            <form onSubmit={criar} noValidate style={{ marginBottom: 16 }}>

                <input placeholder="Cliente"
                    value={cliente}
                    onChange={(e) => setCliente(e.target.value)}
                    className={classesCampo}
                />

                <input placeholder="Peça"
                    value={peca}
                    onChange={(e) => setPeca(e.target.value)}
                    className={classesCampo}
                />

                <input type="number"
                    min={1}
                    value={quantidade}
                    onChange={(e) => setQuantidade(Number(e.target.value))}
                    className={classesCampo + " w-20"}
                />

                <button
                    type="submit"
                    className={
                        "border border-gray-400 rounded-md px-3 py-1 transition duration-150 " +
                        (camposVazios
                            ? "opacity-40 cursor-not-allowed"
                            : "cursor-pointer hover:bg-gray-100 hover:-translate-y-0.5 active:bg-gray-300 active:translate-y-0 dark:hover:bg-gray-800 dark:active:bg-gray-700")
                    }
                >
                    Criar ordem
                </button>

            </form>
            {
                ordens.map((o) => (
                    <CartaoOrdem key={o.id} ordem={o} aoAvancar={avancar} aoApagar={(id) => setOrdemAApagar(id)} />
                ))
            }

            {ordemAApagar !== null && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
                    onClick={() => setOrdemAApagar(null)}
                >
                    <div
                        className="bg-white text-gray-900 rounded-lg shadow-lg p-6 w-full max-w-md"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 className="text-lg font-bold mb-2">Apagar ordem</h2>
                        <p className="mb-6">
                            Tens a certeza que queres apagar a ordem #{ordemAApagar}?
                            <br /> Esta ação não pode ser desfeita.
                        </p>

                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setOrdemAApagar(null)}
                                className="border border-gray-400 rounded-md px-3 py-1 cursor-pointer transition duration-150 hover:bg-gray-100"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={confirmarApagar}
                                className="rounded-md px-3 py-1 cursor-pointer bg-red-600 text-white transition duration-150 hover:bg-red-700"
                            >
                                Apagar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main >
    );
}