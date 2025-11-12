'use client';

import { useState, useEffect } from "react";
import { getPurchases, Purchase } from "../services/purchasesService";

/**
 * Hook personalizado responsável por buscar e gerenciar
 * a lista de compras do sistema.
 *
 * - Busca os dados do backend (via `getPurchases`).
 * - Armazena as compras no estado local.
 * - Expõe o estado e o setter para permitir atualizações externas.
 * - Indica quando os dados ainda estão sendo carregados (`loading`).
 *
 * Esse hook centraliza a lógica de carregamento, deixando
 * os componentes de interface mais limpos e focados em exibição.
 */
export default function usePurchases() {
  // Estado que armazena a lista de compras (dados vindos da API)
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  // Estado que controla o carregamento inicial dos dados
  const [loading, setLoading] = useState(true);

  // Efeito responsável por buscar os dados assim que o componente é montado
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getPurchases(); // chama o serviço da API
        setPurchases(data);                // atualiza o estado
      } catch (error) {
        console.error("Erro ao carregar compras:", error);
      } finally {
        setLoading(false);                 // encerra o carregamento
      }
    }

    fetchData();
  }, []); // executa apenas uma vez (no primeiro render)

  // Retorna os estados e funções úteis para os componentes que usam este hook
  return { purchases, setPurchases, loading };
}