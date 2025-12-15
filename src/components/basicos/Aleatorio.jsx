export default (props) => {
  const aleatorio = parseInt(Math.random() * (props.max - props.min + 1)) + props.min;
  return (
    <div>
      <h2>Valor Aleatório</h2>  
        <p>
            Entre {props.min} e {props.max} = <strong>{aleatorio}</strong>
        </p>
    </div>
    );
};
