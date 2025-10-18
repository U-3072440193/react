import { useState } from "react";



import Compo from "./Compo";
import TotalResult from "./TotalResult";

function List({ foods }) {
  const [selected, setSelected] = useState(foods.map(() => false) 
);
  const counter =(index) => {
    const newSelected = [...selected];
    newSelected[index] = !newSelected[index]; 
    setSelected(newSelected)};
  const number = selected.filter(Boolean).length;

  return (
    <div>
      <div>
        {foods.map((item, index) => (
          <Compo key={index} foods={item} index={index} counter={() => counter(index)} isSelected={selected[index]} />
        ))}
      </div>
      <TotalResult  count={number}/>
    </div>
  );
}

export default List;
