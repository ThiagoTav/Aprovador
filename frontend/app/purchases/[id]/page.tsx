'use client';

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import formatCurrency from "@/utils/formatCurrency";
import StatusTag from "@/components/StatusTag";

/**
 * Interfaces que definem a estrutura de cada item e subitem da compra
 */
interface SubItem {
  descricao: string; // descrição do subitem
  valor: number;     // valor do subitem
}

interface Item {
  descricao: string; // descrição do item
  valor: number;     // valor do item
  subitems?: SubItem[]; // lista opcional de subitens
}

interface Purchase {
  _id: string;       // ID único da compra
  descricao: string; // descrição da compra
  status: string;    // status da compra: pendente, aprovado ou reprovado
  items: Item[];     // lista de itens da compra
  valorTotal: number; // valor total calculado da compra (itens + subitens)
}

/**
 * Página de detalhes de uma compra.
 * Exibe a descrição, status, valor total e lista de itens/subitens.
 * Permite voltar para a lista de compras.
 */
export default function PurchaseDetailPage() {
  const { id } = useParams();        // Pega o ID da compra a partir da URL
  const router = useRouter();        // Hook para navegação programática
  const [purchase, setPurchase] = useState<Purchase | null>(null); // Estado da compra

  /**
   * Busca os detalhes da compra na API ao carregar o componente
   * ou quando o id da URL muda.
   */
  useEffect(() => {
    if (id) {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/purchases/${id}`)
        .then(res => res.json())
        .then(setPurchase)
        .catch(() => setPurchase(null)); // Caso erro, seta purchase como null
    }
  }, [id]);

  // Tela de loading enquanto os dados não chegam
  if (!purchase)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f7fa] text-[#1f2937]">
        <p className="text-lg font-medium">Carregando informações...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#f5f7fa] p-8">
      {/* Container da compra com animação */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8 border border-[#e5e7eb]"
      >
        {/* Descrição da compra */}
        <h1 className="text-3xl font-bold text-[#1f2937] mb-4">{purchase.descricao}</h1>

        {/* Status e valor total */}
        <div className="mb-6 space-y-2 text-[#4b5563]">
          <p>
            <span className="font-semibold text-[#1f2937]">Status:</span>{" "}
            <StatusTag status={purchase.status} /> {/* Tag colorida do status */}
          </p>
          <p>
            <span className="font-semibold text-[#1f2937]">Valor Total:</span>{" "}
            <span className="text-[#2563eb] font-semibold">{formatCurrency(purchase.valorTotal)}</span>
          </p>
        </div>

        {/* Lista de itens e subitens */}
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-[#1f2937] mb-2">Itens da Compra</h2>
          <ul className="space-y-3">
            {purchase.items.map((item, idx) => (
              <li key={idx} className="bg-[#f9fafb] p-3 rounded-xl border border-[#e5e7eb]">
                <p className="text-[#1f2937] font-medium">{item.descricao}</p>
                <p className="text-[#2563eb]">{formatCurrency(item.valor)}</p>

                {/* Lista de subitens, se houver */}
                {item.subitems && item.subitems.length > 0 && (
                  <ul className="mt-2 pl-4 space-y-1 list-disc">
                    {item.subitems.map((si, sidx) => (
                      <li key={sidx} className="text-[#4b5563]">
                        {si.descricao} – {formatCurrency(si.valor)}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Botão para voltar à lista de compras */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={() => router.push("/purchases")}
            className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-5 py-2 rounded-lg font-medium shadow-md transition-colors"
          >
            Voltar
          </button>
        </div>
      </motion.div>
    </div>
  );
}