const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card p-3 shadow-sm" style={{ width: "18rem" }}>
      <img src={img} className="card-img-top" alt={name} />

      <div className="card-body">
        <h5 className="card-title">{name}</h5>

        <h6>Ingredientes:</h6>
        <ul>
          {ingredients.map((ing, i) => (
            <li key={i}>{ing}</li>
          ))}
        </ul>

        <p className="fw-bold mt-3">${price}</p>
      </div>
    </div>
  );
};

export default CardPizza;


