
import './Compo.css';

function Compo({ foods,isSelected,counter }) {
  

  return (
    <div className="container">
      <label>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={counter}
        />{" "}
        {foods.name}
      </label>
      <p>{isSelected ? "+" : "-"}</p>
    </div>
  );
}

export default Compo;
