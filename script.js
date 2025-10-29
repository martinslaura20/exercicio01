let nome =prompt("Olá, tudo bem? Me diga seu nome") 

let biologia = Number(prompt(`Qual a sua nota de biologia, ${nome}?`))
let quimica = Number(prompt(`Qual a sua nota de quimica, ${nome}?`))
let física = Number(prompt(`Qual a sua nota de física, ${nome}?`))

let soma = biologia + quimica + física
let média = soma /3

if (média >= 7){
    alert("Parabéns! Você foi aprovado!")
}
else if (média <= 7){
    alert("Você foi reprovado")
}

/*Quando usamos o prompt sem o number, e se o usuário acabar mandando dois números para serem somados, o prompt vai identificar eles como palavras ao invés de números, e então ao invés de somar, ele vai juntar como se fosse duas palavras, por exemplo: se eu mandar 5 e depois 4, ele vai deixar como 54
Já se usarmos o number, ele vai somar e deixar 9 */








// let teste = prompt("Digite um numero");
// let teste2 = prompt("Digite um numero");

// alert(teste + teste2);