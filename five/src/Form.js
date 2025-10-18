import { useState } from "react";

function Form(){
    let [value,setValue] = useState('');
    let {addTask} = props;
    let setSubmit = e=> {
        e.preventDefault();
        addTask(value);
    }
    return(
        <div>
            <form onSubmit={sendSubmit}>
                <input type="text" 
            className="input" 
            value={value}
            onChange={e=> setValue(e.target.value)}
            />
            </form>
            
        </div>
    )
}

export default Form;