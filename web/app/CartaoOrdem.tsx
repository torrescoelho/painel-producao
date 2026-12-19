//Vai buscar o tipo Ordem ao ficheiro types.ts para que 
//possamos usar a tipagem no componente CartaoOrdem
import { Ordem } from "./types";

//define as propriedades
//o que este componente recebe de quem o usa:
//-ordem:a ordem que vai mostrar 
//-aoAvancar: função que vai ser chamada quando o botão for clicado
//(id: number) => void "funcao que reecbe um numero e nao devolve nada"
type Props = {
    ordem: Ordem;
    aoAvancar: (id: number) => void;
    aoApagar: (id: number) => void;
};

const NOMES_FASES: Record<string, string> = {
    corte: "Corte",
    costura: "Costura",
    acabamento: "Acabamento",
    embalagem: "Embalagem",
    concluida: "Concluída",
};

export default function CartaoOrdem({ ordem, aoAvancar, aoApagar }: Props) {
    const classesBotao =
        "border border-gray-400 rounded-md px-3 py-1 mr-2 cursor-pointer " +
        "transition duration-150 " +
        "hover:bg-gray-100 hover:-translate-y-0.5 " +
        "active:bg-gray-300 active:translate-y-0 " +
        "dark:hover:bg-gray-800 dark:active:bg-gray-700 " +
        "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0";
    return (
        <div style={{ border: "1px solid #ccc", borderRadius: 8, padding: 12, marginBottom: 8 }}>

            <strong>#{ordem.id} {ordem.peca}</strong> ({ordem.quantidade} un.) - {ordem.cliente}

            <p>Fase: {NOMES_FASES[ordem.fase] ?? ordem.fase}</p>

            <button onClick={() => aoAvancar(ordem.id)} disabled={ordem.fase === "concluida"} className={classesBotao}>
                Avançar fase
            </button>
            <button onClick={() => aoApagar(ordem.id)} className={classesBotao + " hover:bg-red-100 hover:border-red-500 dark:hover:bg-red-950 dark:hover:text-red-300"}>
                Apagar ordem
            </button>

        </div>
    );
}