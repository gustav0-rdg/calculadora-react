import { useState } from 'react'
import Display from './components/Display'
import calculate from './calculate'
import Button from './components/Button'
import './App.css'

function App() {
  const [text, setText] = useState("");
  const [operador, setOperador] = useState("");
  const [valorAnterior, setValorAnterior] = useState("");
  const [valorAtual, setValorAtual] = useState("");
  const [resultado, setResultado] = useState("");

  const addValor = (value) =>{
    setValorAtual(valorAtual+value);
  }

  const addOperador = (value) =>{
    setOperador(value);
    setValorAnterior(valorAtual);
    setValorAtual("");
  }
  
  const addText = (value) =>{
    setText(text + value);
  }
  
  return(

      <div className='calc'>
        <Display currentOperation={text} result={resultado} />


        <Button addText={addText} func={addOperador} btnClass={'calc__operator-adv'} text={"AC"} />
        <Button addText={addText} func={addOperador} btnClass={'calc__operator-adv'} text={"√"} />
        <Button addText={addText} func={addOperador} btnClass={'calc__operator-adv'} text={"%"} />
        <Button addText={addText} func={addOperador} btnClass={'calc__operator'} text={"÷"} />


        <Button addText={addText} func={addValor} btnClass={'calc__number'} text={"1"} />
        <Button addText={addText} func={addValor} btnClass={'calc__number'} text={"2"} />
        <Button addText={addText} func={addValor} btnClass={'calc__number'} text={"3"} />
        <Button addText={addText} func={addOperador} btnClass={'calc__operator'} text={"+"} />

        <Button addText={addText} func={addValor} btnClass={'calc__number'} text={"4"} />
        <Button addText={addText} func={addValor} btnClass={'calc__number'} text={"5"} />
        <Button addText={addText} func={addValor} btnClass={'calc__number'} text={"6"} />
        <Button addText={addText} func={addOperador} btnClass={'calc__operator'} text={"-"} />

        <Button addText={addText} func={addValor} btnClass={'calc__number'} text={"7"} />
        <Button addText={addText} func={addValor} btnClass={'calc__number'} text={"8"} />
        <Button addText={addText} func={addValor} btnClass={'calc__number'} text={"9"} />
        <Button addText={addText} func={addOperador} btnClass={'calc__operator'} text={"×"} />

        <Button addText={addText} func={addValor} btnClass={'calc__number__zero'} text={"0"} />
        <Button addText={addText} func={addValor} btnClass={'calc__number'} text={"."} />

        <button
          onClick={() => {
            const result = calculate(valorAnterior, valorAtual, operador);
            setResultado(result);
            setValorAtual(result);
          }}
          className='calc__operator'
        >
          =
        </button>
      </div>
  )
}

export default App
