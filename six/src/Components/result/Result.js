import './Result.css'

function Result({correct,questions}){
    return(
        <div>
            <p className="text">Вы отгадали <b>{correct}</b> ответ{correct===1? "": correct>=2 && correct<=4 ? "a": "ов"} из <b>{questions.length}</b></p>
            <a href="/" className='but'>One more time</a>
        </div>
    )
}

export default Result;