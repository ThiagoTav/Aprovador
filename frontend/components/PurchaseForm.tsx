'use client';

import { useState } from 'react';
import { motion } from 'framer-motion'; // animações sutis para UX

// Interfaces para definir estrutura dos itens
interface SubItem {
  descricao: string;
  valor: number;
}

interface Item {
  descricao: string;
  valor: number;
  subitems?: SubItem[];
}

/**
 * Formulário para criar uma nova compra.
 * Envia dados de descrição e itens ao backend via POST.
 * Mantém estilo visual moderno e consistente com o restante do app.
 */
export default function PurchaseForm() {
  const [descricao, setDescricao] = useState('');
  const [items, setItems] = useState<Item[]>([{ descricao: '', valor: 0, subitems: [] }]);

  // Função para submeter o formulário
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/purchases`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ descricao, items }),
    });

    if (res.ok) {
      alert('Compra criada com sucesso!');
      setDescricao('');
      setItems([{ descricao: '', valor: 0, subitems: [] }]);
    } else {
      alert('Erro ao criar compra.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex items-center justify-center p-6">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-xl border border-[#e5e7eb]
                   hover:shadow-2xl transition-all duration-300"
      >
        {/* Título */}
        <h1 className="text-3xl font-bold mb-6 text-[#1f2937] text-center">
          Criar Nova Compra
        </h1>

        {/* Campo de descrição */}
        <div className="mb-6">
          <label className="block text-[#1f2937] font-semibold mb-2">Descrição</label>
          <input
            type="text"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Ex: Compra de materiais elétricos"
            className="w-full border border-[#e5e7eb] rounded-lg p-3
                       focus:ring-2 focus:ring-[#2563eb] outline-none text-[#1f2937]
                       placeholder:text-[#9ca3af]"
            required
          />
        </div>

        {/* Botão de envio */}
        <button
          type="submit"
          className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium
                     py-3 rounded-lg transition-colors shadow-md"
        >
          Criar Compra
        </button>
      </motion.form>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion'; // animações sutis para UX

// Interfaces para definir estrutura dos itens
interface SubItem {
  descricao: string;
  valor: number;
}

interface Item {
  descricao: string;
  valor: number;
  subitems?: SubItem[];
}

/**
 * Formulário para criar uma nova compra.
 * Envia dados de descrição e itens ao backend via POST.
 * Mantém estilo visual moderno e consistente com o restante do app.
 */
export default function PurchaseForm() {
  const [descricao, setDescricao] = useState('');
  const [items, setItems] = useState<Item[]>([{ descricao: '', valor: 0, subitems: [] }]);

  // Função para submeter o formulário
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/purchases`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ descricao, items }),
    });

    if (res.ok) {
      alert('Compra criada com sucesso!');
      setDescricao('');
      setItems([{ descricao: '', valor: 0, subitems: [] }]);
    } else {
      alert('Erro ao criar compra.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex items-center justify-center p-6">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-xl border border-[#e5e7eb]
                   hover:shadow-2xl transition-all duration-300"
      >
        {/* Título */}
        <h1 className="text-3xl font-bold mb-6 text-[#1f2937] text-center">
          Criar Nova Compra
        </h1>

        {/* Campo de descrição */}
        <div className="mb-6">
          <label className="block text-[#1f2937] font-semibold mb-2">Descrição</label>
          <input
            type="text"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Ex: Compra de materiais elétricos"
            className="w-full border border-[#e5e7eb] rounded-lg p-3
                       focus:ring-2 focus:ring-[#2563eb] outline-none text-[#1f2937]
                       placeholder:text-[#9ca3af]"
            required
          />
        </div>

        {/* Botão de envio */}
        <button
          type="submit"
          className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium
                     py-3 rounded-lg transition-colors shadow-md"
        >
          Criar Compra
        </button>
      </motion.form>
    </div>
  );
}