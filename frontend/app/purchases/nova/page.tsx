'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { X } from "lucide-react";

/**
 * Componente da página de criação de uma nova compra.
 * Permite adicionar múltiplos itens, definir status e enviar os dados para o backend.
 */
export default function NewPurchasePage() {
  const router = useRouter(); // Hook para navegação programática

  // Estados do formulário
  const [descricao, setDescricao] = useState(""); // Descrição da compra
  const [status, setStatus] = useState("pendente"); // Status da compra
  const [items, setItems] = useState([{ descricao: "", valor: 0 }]); // Lista de itens da compra

  /**
   * Adiciona um novo item vazio à lista de items
   */
  const handleAddItem = () => setItems([...items, { descricao: "", valor: 0 }]);

  /**
   * Atualiza os campos de um item específico (descrição ou valor)
   * @param index índice do item na lista
   * @param field campo a ser atualizado ("descricao" ou "valor")
   * @param value valor do campo
   */
  const handleItemChange = (index: number, field: string, value: string | number) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  /**
   * Remove um item da lista de items
   * @param index índice do item a ser removido
   */
  const handleRemoveItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  /**
   * Envia os dados do formulário para a API e redireciona para a lista de compras
   * @param e evento de submit do formulário
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/purchases`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ descricao, status, items }),
      });
      router.push("/purchases"); // Redireciona após criar a compra
    } catch (error) {
      console.error("Erro ao criar a compra:", error);
      alert("Ocorreu um erro ao criar a compra. Tente novamente.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] p-8 text-[#1f2937]">
      {/* Container com animação */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8 border border-[#e5e7eb]"
      >
        {/* Título da página */}
        <h1 className="text-3xl font-bold mb-6 text-[#1f2937]">Nova Compra</h1>

        {/* Formulário de nova compra */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Campo Descrição */}
          <div>
            <label className="block text-[#1f2937] font-medium mb-2">
              Descrição da compra:
            </label>
            <input
              className="border border-[#e5e7eb] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb] rounded-lg p-3 w-full outline-none text-[#1f2937]"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Ex: Compra de cabos e conexões"
              required
            />
          </div>

          {/* Campo Status */}
          <div>
            <label className="block text-[#1f2937] font-medium mb-2">
              Status da compra:
            </label>
            <select
              className="border border-[#e5e7eb] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb] rounded-lg p-3 w-full outline-none text-[#1f2937] bg-white"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="pendente">Pendente</option>
              <option value="aprovado">Aprovado</option>
              <option value="reprovado">Reprovado</option>
            </select>
          </div>

          {/* Lista de Itens */}
          <div className="space-y-5">
            {items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative border border-[#e5e7eb] bg-[#f9fafb] p-5 rounded-xl shadow-sm"
              >
                {/* Botão para remover item */}
                <button
                  type="button"
                  onClick={() => handleRemoveItem(i)}
                  className="absolute top-3 right-3 text-[#dc2626] hover:text-red-700 transition"
                  title="Remover item"
                >
                  <X size={20} />
                </button>

                {/* Inputs do item */}
                <label className="block font-medium mb-2 text-[#1f2937]">
                  Item {i + 1}
                </label>
                <input
                  className="border border-[#e5e7eb] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb] rounded-lg p-3 w-full mb-3 outline-none text-[#1f2937]"
                  placeholder="Descrição do item"
                  value={item.descricao}
                  onChange={(e) => handleItemChange(i, "descricao", e.target.value)}
                  required
                />
                <input
                  type="number"
                  className="border border-[#e5e7eb] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb] rounded-lg p-3 w-full outline-none text-[#1f2937]"
                  placeholder="Valor (R$)"
                  value={item.valor}
                  onChange={(e) => handleItemChange(i, "valor", parseFloat(e.target.value))}
                  required
                />
              </motion.div>
            ))}
          </div>

          {/* Botões do formulário */}
          <div className="flex items-center justify-between mt-8">
            {/* Adicionar Item */}
            <button
              type="button"
              onClick={handleAddItem}
              className="bg-[#4b5563] hover:bg-[#374151] text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-md"
            >
              + Adicionar Item
            </button>

            {/* Cancelar / Criar Compra */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => router.push("/purchases")}
                className="bg-[#9ca3af] hover:bg-[#6b7280] text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-md"
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-6 py-2.5 rounded-lg font-semibold shadow-md transition-colors"
              >
                Criar Compra
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}