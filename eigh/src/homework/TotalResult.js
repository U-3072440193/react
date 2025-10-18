import './Compo.css';
function TotalResult({count}){
    
    if(count)
    return(
        <div className='container two'>
            Выбрано {count} {count > 4 ? "позиций": count === 1 ?  "позиция": "позиции"}
        </div>
    )
}
export default TotalResult;