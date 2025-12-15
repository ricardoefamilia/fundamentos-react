export default function ComParametro(props) {
  return (
    <div>
      <h2>{props.titulo}</h2>
      <p>Aluno: {props.nome}</p>
      <p>Nota: {props.nota}</p>
      <p>
        O aluno está &nbsp;
        {props.nota >= 7 ? (
          <label class="sitAprovado">Aprovado</label>
        ) : (
          <label class="sitReprovado">Reprovado</label>
        )}
      </p>
    </div>
  );
}
