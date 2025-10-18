

function Task(props){
    let {task,doneTask,index,deleteTask} = props;
    return(
        <div className="task">
            {task.text}
            <button onClick={()=> doneTask(index)}>p</button>
            <button onClick={()=> deleteTask(index)}>p</button>
        </div>
    )
    
}
export default Task;