import './Button.css'

export default function Button({text, addText, btnClass, func}){
    return(
        <button 
            className={`${btnClass} button`}
            value={text}
            onClick={(e) => {
                if (e.target.value == "AC") return
                func(e.target.value);
                addText(e.target.value);
            }}>
            {text}
        </button>
    )
}