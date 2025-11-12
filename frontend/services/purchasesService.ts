/**
 * Tipagem que representa o formato de uma compra no sistema.
 * 
 * Cada "Purchase" possui:
 * - _id: identificador único do MongoDB
 * - name: nome da compra
 * - price: valor total
 * - status: situação atual (ex: "pendente", "aprovado", "reprovado")
 */
export interface Purchase {
  _id: string;
  name: string;
  price: number;
  status: string;
}

/**
 * URL base da API de compras (backend).
 * 
 * Em produção, o ideal é usar:
 * process.env.NEXT_PUBLIC_API_URL
 * 
 * Exemplo:
 * const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/purchases`;
 */
const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/purchases`;

/**
 * Busca todas as compras registradas na API.
 * 
 * @returns Lista de objetos `Purchase`
 */
export async function getPurchases(): Promise<Purchase[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Erro ao buscar compras");
  return res.json();
}

/**
 * Busca uma compra específica pelo seu ID.
 * 
 * @param id - Identificador da compra (MongoDB ObjectId)
 * @returns Objeto `Purchase` correspondente
 */
export async function getPurchaseById(id: string): Promise<Purchase> {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Compra não encontrada");
  return res.json();
}

/**
 * Deleta uma compra com base no ID informado.
 * 
 * @param id - Identificador da compra (MongoDB ObjectId)
 * @returns Resposta JSON da API (geralmente a compra removida)
 */
export async function deletePurchase(id: string) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Erro ao deletar compra");
  return res.json();
}

/**
 * Atualiza apenas o status de uma compra específica.
 * 
 * @param id - Identificador da compra
 * @param status - Novo status (ex: "pendente", "aprovado", "reprovado")
 * @returns Objeto atualizado retornado pela API
 */
export async function updatePurchaseStatus(id: string, status: string) {
  const res = await fetch(`${API_URL}/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  if (!res.ok) throw new Error("Erro ao atualizar status da compra");
  return res.json();
}