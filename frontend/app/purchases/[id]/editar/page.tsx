'use client';

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";

/**
 * Página de edição de uma compra existente.
 * Permite atualizar a descrição, status e itens de uma compra.
 * Ao finalizar, envia os dados atualizados para o backend (método PUT)
 * e redireciona o usuário de volta para a lista de compras.
 */
export default function EditPurchasePage() {
  const router = useRouter(); // Hook para navegação programática
  const { id } = useParams(); // Pega o ID da compra a partir da URL dinâmica (/purchases/[id]/editar)

  // Estados do formulário
  const [descricao, setDescricao] = useState(""); // Descrição da compra
  const [status, setStatus] = useState("pendente"); // Status inicial da compra
  const [items, setItems] = useState<{ descricao: string; valor: number }[]>([]); // Lista de itens
  const [loading, setLoading] = useState(true); // Controle de carregamento da página

  /**
   * useEffect → busca os dados da compra na API ao montar o componente.
   * Carrega a descrição, status e itens existentes para preencher o formulário.
   */
  useEffect(() => {
    const fetchPurchase = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/purchases/${id}`);
        const data = await res.json();
        setDescricao(data.descricao);
        setStatus(data.status || "pendente");
        setItems(data.items || []);
      } catch (err) {
        console.error("Erro ao buscar compra:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPurchase();
  }, [id]);

  /** 
   * handleAddItem → adiciona um novo item vazio ao formulário.
   * Cada item contém uma descrição e um valor numérico.
   */
  const handleAddItem = () => setItems([...items, { descricao: "", valor: 0 }]);

  /**
   * handleItemChange → atualiza o valor de um campo (descrição ou valor)
   * de um item específico da lista.
   */
  const handleItemChange = (index: number, field: string, value: string | number) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value;
    setItems(updatedItems);
  };

  /**
   * handleRemoveItem → remove um item da lista pelo índice.
   */
  const handleRemoveItem = (index: number) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
  };

  /**
   * handleSubmit → envia os dados atualizados para o backend.
   * Método PUT atualiza a compra com base no ID.
   * Após o sucesso, redireciona o usuário para a lista de compras.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/purchases/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ descricao, status, items }),
    });
    router.push("/purchases");
  };

  // Exibe tela de carregamento enquanto busca dados
  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f7fa] text-[#1f2937]">
        <p>Carregando compra...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#f5f7fa] py-10 px-4 text-[#1f2937]">
      {/* Container principal com animação de entrada */}
      <motion.div
        className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8 border border-[#e5e7eb]"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Título da página */}
        <h1 className="text-3xl font-bold mb-6 text-[#1f2937]">Editar Compra</h1>

        {/* Formulário principal */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Campo de descrição */}
          <div>
            <label className="block text-[#1f2937] font-medium mb-2">Descrição:</label>
            <input
              className="border border-[#e5e7eb] rounded-lg p-3 w-full focus:ring-2 focus:ring-[#2563eb] outline-none text-[#1f2937]"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              required
            />
          </div>

          {/* Campo de status */}
          <div>
            <label className="block text-[#1f2937] font-medium mb-2">Status da compra:</label>
            <select
              className="border border-[#e5e7eb] rounded-lg p-3 w-full focus:ring-2 focus:ring-[#2563eb] outline-none text-[#1f2937] bg-white"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="pendente">Pendente</option>
              <option value="aprovado">Aprovado</option>
              <option value="reprovado">Reprovado</option>
            </select>
          </div>

          {/* Lista dinâmica de itens */}
          <div className="space-y-4">
            {items.map((item, i) => (
              <div key={i} className="border border-[#e5e7eb] p-4 rounded-xl bg-[#f9fafb] relative">
                {/* Botão para remover item */}
                <button
                  type="button"
                  onClick={() => handleRemoveItem(i)}
                  className="absolute top-2 right-2 text-[#dc2626] hover:text-red-700 transition"
                  title="Remover item"
                >
                  ×
                </button>

                <label className="block text-[#1f2937] font-semibold mb-2">Item {i + 1}</label>
                {/* Campo de descrição do item */}
                <input
                  className="border border-[#e5e7eb] rounded-lg p-2 w-full mb-3 text-[#1f2937] focus:ring-2 focus:ring-[#2563eb] outline-none"
                  placeholder="Descrição do item"
                  value={item.descricao}
                  onChange={(e) => handleItemChange(i, "descricao", e.target.value)}
                  required
                />
                {/* Campo de valor do item */}
                <input
                  type="number"
                  className="border border-[#e5e7eb] rounded-lg p-2 w-full text-[#1f2937] focus:ring-2 focus:ring-[#2563eb] outline-none"
                  placeholder="Valor"
                  value={item.valor}
                  onChange={(e) => handleItemChange(i, "valor", parseFloat(e.target.value))}
                  required
                />
              </div>
            ))}
          </div>

          {/* Botões de ação */}
          <div className="flex flex-wrap gap-4 mt-6">
            {/* Adicionar novo item */}
            <button
              type="button"
              onClick={handleAddItem}
              className="bg-[#4b5563] hover:bg-[#374151] text-white px-4 py-2 rounded-lg transition shadow-md"
            >
              + Adicionar Item
            </button>

            {/* Salvar alterações */}
            <button
              type="submit"
              className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-6 py-2 rounded-lg transition shadow-md"
            >
              Salvar Alterações
            </button>

            {/* Cancelar e voltar à lista */}
            <button
              type="button"
              onClick={() => router.push("/purchases")}
              className="bg-[#9ca3af] hover:bg-[#6b7280] text-white px-6 py-2 rounded-lg transition shadow-md"
            >
              Cancelar
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}