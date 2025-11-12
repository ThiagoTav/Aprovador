/**
 * Converte um número em formato monetário brasileiro (R$).
 * @param value - Valor numérico a ser formatado.
 * @returns string formatada como moeda brasileira, ex: "R$ 1.500,00"
 * 
 * Observações:
 * - Se o valor for null ou undefined, retorna "R$ 0,00".
 * - Utiliza a API Intl.NumberFormat do JS para formatação local.
 */
const formatCurrency = (value: number) => {
  if (value == null) return 'R$ 0,00';
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

export default formatCurrency;
