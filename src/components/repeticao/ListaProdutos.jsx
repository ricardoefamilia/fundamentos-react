import produtos from "../../data/produtos";
import "./TabelaProduto.css";
export default props => {
    return (
        <div className="TabelaProdutos">
            <table className="tabela-produtos"><caption><strong>Tabela Produtos</strong></caption>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Produto</th>
                        <th>Valor</th>
                    </tr>
                </thead>
                <tbody>
                    {produtos.map((produto, i) => (
                        <tr key={produto.id} className={i % 2 == 0 ? 'par' : ''}>
                            <td>{produto.id}</td>
                            <td>{produto.nome}</td>
                            <td>R$ {produto.valor.toFixed(2).replace('.', ',')}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}