/**
 * Componente visual para exibir o status de uma compra.
 * Cada status (pendente, aprovado, reprovado) tem uma cor distinta e estilização suave.
 */
interface StatusTagProps {
  status: 'pendente' | 'aprovado' | 'reprovado';
}

const StatusTag = ({ status }: StatusTagProps) => {
  // Define o estilo base e cores específicas conforme o status
  let style = 'bg-gray-200 text-gray-800'; // padrão

  if (status === 'pendente') style = 'bg-yellow-100 text-yellow-800';
  else if (status === 'aprovado') style = 'bg-green-100 text-green-800';
  else if (status === 'reprovado') style = 'bg-red-100 text-red-800';

  return (
    <span
      className={`px-3 py-1 rounded-full font-semibold text-sm capitalize ${style}`}
    >
      {status}
    </span>
  );
};

export default StatusTag;