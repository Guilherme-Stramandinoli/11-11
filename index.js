// criamos variaveis para armazeena o valor que digitarmos no formulário
let email = document.querySelector("#exampleInputEmail1").value
let senha = document.querySelector("#exampleInputPassword1").textContent
let login = document.querySelector("#login")

//banco de dados fake
let emailBanco = "guilherme.esteves@aluno.gmail.com"
let senhaBanco = "Isisis"
login.addEventListener("click",(e)=>{
    e.preventDefault();

    if(email.value === emailBanco && senha.value === senhaBanco)
    {
        alert("Acesso permitido")
    
    }else{
         console.log(email.value,senha.value)
          alert("acesso negado")
    }


})