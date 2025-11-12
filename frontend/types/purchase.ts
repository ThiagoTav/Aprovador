// Interfaces para tipagem dos dados da compra
export interface SubItem {
  descricao: string;
  valor: number;
}

export interface Item {
  descricao: string;
  valor: number;
  subitems?: SubItem[];
}

export interface Purchase {
  _id: string;
  descricao: string;
  status: 'pendente' | 'aprovado' | 'reprovado';
  items: Item[];
  valorTotal?: number; // Calculado dinamicamente
}