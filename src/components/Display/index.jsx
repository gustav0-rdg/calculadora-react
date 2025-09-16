export default function Display({currentOperation, result}){
    return(
        <div className="display">
            <small>{currentOperation}</small>
            <p>{result}</p>
        </div>
    )
}