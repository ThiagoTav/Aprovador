'use client';
import Link from "next/link";
import { motion } from "framer-motion";
import { Purchase } from "../services/purchasesService";
import formatCurrency from "../utils/formatCurrency";

/**
 * Componente de listagem de compras.
 * Exibe todas as compras com nome, valor, status e ações (alterar status / excluir).
 */
interface Props {
  purchases: Purchase[];
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, status: string) => void;
}

export default function PurchaseList({ purchases, onDelete, onToggleStatus }: Props) {
  if (purchases.length === 0) {
    return (
      <div className="text-center text-[#4b5563] py-8 bg-white rounded-xl shadow-md border border-[#e5e7eb]">
        Nenhuma compra encontrada.
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {purchases.map((p, index) => (
        <motion.li
          key={p._id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className="bg-white p-5 rounded-2xl shadow-lg border border-[#e5e7eb] flex justify-between items-center hover:shadow-xl transition-all"
        >
          {/* Dados principais da compra */}
          <div>
            <Link
              href={`/purchases/${p._id}`}
              className="text-lg font-semibold text-[#2563eb] hover:underline"
            >
              {p.name}
            </Link>
            <p className="text-[#1f2937] mt-1">{formatCurrency(p.price)}</p>
            <p className="text-sm text-[#4b5563] mt-1">
              Status:{" "}
              <span
                className={`font-semibold ${
                  p.status === "aprovado"
                    ? "text-green-600"
                    : p.status === "reprovado"
                    ? "text-red-600"
                    : "text-yellow-600"
                }`}
              >
                {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
              </span>
            </p>
          </div>

          {/* Botões de ação */}
          <div className="flex gap-3">
            <button
              className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-4 py-2 rounded-lg text-sm font-medium shadow-md transition"
              onClick={() => onToggleStatus(p._id, p.status)}
            >
              Alterar Status
            </button>
            <button
              className="bg-[#dc2626] hover:bg-[#b91c1c] text-white px-4 py-2 rounded-lg text-sm font-medium shadow-md transition"
              onClick={() => onDelete(p._id)}
            >
              Excluir
            </button>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}