'use client';

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, Edit, Trash2 } from "lucide-react";
import formatCurrency from "@/utils/formatCurrency";
import StatusTag from "@/components/StatusTag";

/**
 * Página principal de listagem de compras.
 * Permite visualizar todas as compras, filtrar por status,
 * acessar detalhes, editar ou excluir cada compra.
 */
export default function PurchasesPage() {
  // Estado com todas as compras carregadas
  const [purchases, setPurchases] = useState<any[]>([]);
  
  // Estado do filtro de status: pendente, aprovado, reprovado ou vazio para todos
  const [statusFilter, setStatusFilter] = useState("");
  
  // Estado de loading enquanto a API responde
  const [loading, setLoading] = useState(false);

  /**
   * Função que busca todas as compras na API.
   * Se o statusFilter estiver preenchido, adiciona como query string.
   */
  const fetchPurchases = async () => {
    setLoading(true);
    const url = `${process.env.NEXT_PUBLIC_API_URL}/purchases${statusFilter ? `?status=${statusFilter}` : ""}`;
    const res = await fetch(url);
    const data = await res.json();
    setPurchases(data);
    setLoading(false);
  };

  // Sempre que o filtro de status mudar, refaz a requisição
  useEffect(() => {
    fetchPurchases();
  }, [statusFilter]);

  /**
   * Exclui uma compra com base no ID.
   * Mostra confirmação antes de deletar.
   * Atualiza a lista local de compras após exclusão bem-sucedida.
   */
  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir esta compra?")) return;

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/purchases/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setPurchases((prev) => prev.filter((p) => p._id !== id));
      alert("Compra excluída com sucesso!");
    } else {
      alert("Erro ao excluir a compra. Verifique o console.");
      console.error(await res.text());
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] p-8 text-[#1f2937]">
      {/* Container principal da tabela */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8 border border-[#e5e7eb]"
      >
        {/* Cabeçalho da página com título e botão de nova compra */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[#1f2937]">Gerenciador de Compras</h1>
          <a
            href="/purchases/nova"
            className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition"
          >
            + Nova Compra
          </a>
        </div>

        {/* Filtro de status */}
        <div className="mb-6 flex items-center gap-3">
          <label className="text-[#1f2937] font-medium">Filtrar por status:</label>
          <select
            className="border border-[#e5e7eb] rounded-lg p-2 focus:ring-2 focus:ring-[#2563eb] focus:outline-none"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Todos</option>
            <option value="pendente">Pendente</option>
            <option value="aprovado">Aprovado</option>
            <option value="reprovado">Reprovado</option>
          </select>
        </div>

        {/* Mensagem de loading ou tabela vazia */}
        {loading ? (
          <p className="text-center text-[#4b5563] font-medium">Carregando compras...</p>
        ) : purchases.length === 0 ? (
          <div className="text-center text-[#4b5563] mt-10">
            <p className="text-lg">Nenhuma compra encontrada.</p>
          </div>
        ) : (
          // Tabela de compras com animação na entrada
          <motion.table
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="w-full border-collapse"
          >
            <thead>
              <tr className="bg-[#f3f4f6] text-[#1f2937] border-b border-[#e5e7eb]">
                <th className="p-3 text-left font-semibold">Descrição</th>
                <th className="p-3 text-left font-semibold">Status</th>
                <th className="p-3 text-left font-semibold">Valor Total</th>
                <th className="p-3 text-center font-semibold">Ações</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map((p, index) => (
                <motion.tr
                  key={p._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-[#e5e7eb] hover:bg-[#f9fafb] transition"
                >
                  {/* Descrição da compra */}
                  <td className="p-3">{p.descricao}</td>

                  {/* Status com tag colorida */}
                  <td className="p-3">
                    <StatusTag status={p.status} />
                  </td>

                  {/* Valor total formatado */}
                  <td className="p-3 font-medium">{formatCurrency(p.valorTotal || 0)}</td>

                  {/* Ações: ver, editar, excluir */}
                  <td className="p-3 text-center">
                    <div className="flex justify-center gap-4">
                      {/* Ver detalhes */}
                      <a
                        href={`/purchases/${p._id}`}
                        className="text-[#2563eb] hover:text-[#1d4ed8] transition"
                        title="Ver detalhes"
                      >
                        <Eye size={20} />
                      </a>

                      {/* Editar compra */}
                      <a
                        href={`/purchases/${p._id}/editar`}
                        className="text-[#16a34a] hover:text-green-700 transition"
                        title="Editar compra"
                      >
                        <Edit size={20} />
                      </a>

                      {/* Excluir compra */}
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="text-[#dc2626] hover:text-red-700 transition"
                        title="Excluir compra"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </motion.table>
        )}
      </motion.div>
    </div>
  );
}