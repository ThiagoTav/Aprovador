import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Purchase } from './schemas/purchase.schema';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { UpdatePurchaseDto } from './dto/update-purchase.dto';

@Injectable()
export class PurchasesService {
  constructor(@InjectModel('Purchase') private purchaseModel: Model<Purchase>) {}

  async create(dto: CreatePurchaseDto): Promise<Purchase> {
    const created = new this.purchaseModel(dto);
    return created.save();
  }

  async findAll(status?: string): Promise<any[]> {
    const filter = status ? { status } : {};
    const purchases = await this.purchaseModel.find(filter).lean();
    return purchases.map(p => ({
      ...p,
      valorTotal: (p.items || []).reduce((acc, item) => {
        const subSum = (item.subitems || []).reduce((s, si) => s + (si.valor || 0), 0);
        return acc + (item.valor || 0) + subSum;
      }, 0),
    }));
  }

  async findOne(id: string): Promise<Purchase> {
    const purchase = await this.purchaseModel.findById(id);
    if (!purchase) throw new NotFoundException('Compra não encontrada');
    return purchase;
  }

  async update(id: string, dto: UpdatePurchaseDto): Promise<Purchase> {
    const updated = await this.purchaseModel.findByIdAndUpdate(id, dto, { new: true });
    if (!updated) throw new NotFoundException('Compra não encontrada');
    return updated;
  }

  async remove(id: string) {
    const deleted = await this.purchaseModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Compra não encontrada');
    return { message: 'Compra removida com sucesso' };
  }

  async updateStatus(id: string, status: 'pendente'|'aprovado'|'reprovado') {
    const updated = await this.purchaseModel.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) throw new NotFoundException('Compra não encontrada');
    return updated;
  }
}