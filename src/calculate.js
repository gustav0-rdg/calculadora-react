export default function calculate(a, b, operador){
    let resultado;
    console.log(a, b, operador);
    switch(operador){
        case "+":
            resultado = Number(a) + Number(b);
            break
        case "-":
            resultado = Number(a) - Number(b);
            break
        case "×":
            resultado = Number(a) * Number(b);
            break
        case "÷":
            resultado = Number(a) / Number(b);
            break
    }
    console.log(resultado);
    return resultado
}