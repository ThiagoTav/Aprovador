import { Schema, Document } from 'mongoose';

export interface SubItem {
  descricao: string;
  valor: number;
}

export interface Item {
  descricao: string;
  valor: number;
  subitems?: SubItem[];
}

export interface Purchase extends Document {
  descricao: string;
  status: 'pendente' | 'aprovado' | 'reprovado';
  items: Item[];
  valorTotal?: number;
}

const SubItemSchema = new Schema<SubItem>({
  descricao: { type: String, required: true },
  valor: { type: Number, required: true },
}, { _id: true });

const ItemSchema = new Schema<Item>({
  descricao: { type: String, required: true },
  valor: { type: Number, required: true },
  subitems: { type: [SubItemSchema], default: [] },
}, { _id: true });

export const PurchaseSchema = new Schema<Purchase>({
  descricao: { type: String, required: true },
  status: { type: String, enum: ['pendente', 'aprovado', 'reprovado'], default: 'pendente' },
  items: { type: [ItemSchema], default: [] },
}, { timestamps: true, toJSON: { virtuals: true } });

PurchaseSchema.virtual('valorTotal').get(function () {
  return (this.items || []).reduce((acc: number, item: any) => {
    const subSum = (item.subitems || []).reduce((s: number, si: any) => s + si.valor, 0);
    return acc + item.valor + subSum;
  }, 0);
});
