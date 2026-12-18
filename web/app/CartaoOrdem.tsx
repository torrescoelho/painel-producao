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

export default function CartaoOrdem({ ordem, aoAvancar, aoApagar }: Props) {
    const estiloBotao = { border: "1px solid #888", borderRadius: 6, padding: "4px 10px", cursor: "pointer", marginRight: 8 };

    return (
    <div style={{ border: "1px solid #ccc", borderRadius: 8, padding: 12, marginBottom: 8 }}>

    <strong>#{ordem.id} {ordem.peca}</strong> ({ordem.quantidade} un.) - {ordem.cliente}

    <p>Fase: {ordem.fase}</p>

    <button onClick={() => aoAvancar(ordem.id)} disabled={ordem.fase === "concluida"} style={estiloBotao}>
        Avancar fase
    </button>
    <button onClick={() => aoApagar(ordem.id)} style={estiloBotao}>
        Apagar ordem
    </button>

    </div>
    );
    }