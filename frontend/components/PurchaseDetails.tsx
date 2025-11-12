'use client';
import { Purchase } from "../services/purchasesService";
import formatCurrency from "../utils/formatCurrency";
import { motion } from "framer-motion"; // animação suave

interface Props {
  purchase: Purchase;
}

/**
 * Componente de detalhes de uma compra individual.
 * Exibe informações como nome, preço, status e ID, com estilização moderna.
 */
export default function PurchaseDetails({ purchase }: Props) {
  return (
    <motion.div
      // animação de entrada sutil
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-[#ffffff] border border-[#e5e7eb] p-6 rounded-2xl shadow-md max-w-md mx-auto
                 text-[#1f2937] hover:shadow-lg transition-all duration-200"
    >
      {/* Título da compra */}
      <h1 className="text-2xl font-bold mb-3 text-[#111827]">
        {purchase.name}
      </h1>

      {/* Preço formatado com cor de destaque */}
      <p className="text-lg mb-2">
        <span className="font-semibold text-[#111827]">Preço:</span>{" "}
        <span className="text-[#2563eb] font-semibold">
          {formatCurrency(purchase.price)}
        </span>
      </p>

      {/* Status com cor condicional */}
      <p className="mb-2">
        <span className="font-semibold text-[#111827]">Status:</span>{" "}
        <span
          className={`px-2 py-1 rounded-md text-sm font-medium ${
            purchase.status === "aprovado"
              ? "bg-green-100 text-green-700"
              : purchase.status === "reprovado"
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {purchase.status}
        </span>
      </p>

      {/* ID do documento */}
      <p className="text-sm text-[#6b7280] mt-3 select-text">
        <span className="font-semibold text-[#111827]">ID:</span> {purchase._id}
      </p>
    </motion.div>
  );
}