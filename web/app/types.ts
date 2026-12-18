//define que campos tem uma ordem e de que tipo é cada um
// serve para que o typescript saiba que tipo de 
// dado é cada campo e para que possamos usar a tipagem
//  no componente CartaoOrdem
export type Ordem = {
id: number;
cliente: string;
peca: string;
quantidade: number;
fase: string;
};