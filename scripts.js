// document = acessa o HTML
// querySelector = seleciona um elemento do HTML
// .nome = seleciona uma classe chamada nome

let nome = document.querySelector(".nome")
let personagem = document.querySelector(".personagem")


// cria uma funcao para escolher os personagens
function escolherPersonagem(nomePersonagem, imagemPersonagem, corPersonagem){

    // innerHTML = coloca conteúdo dentro do HTML
    nome.innerHTML = nomePersonagem

    // src = define a imagem que será exibida
    personagem.src = imagemPersonagem

    // style.color = altera a cor do texto
    nome.style.color = corPersonagem
    
}

// cria uma funcao para ler a foto
function lerFoto(foto){

    // onchange = quando algo muda
    // onclick = quando clica em algo
    // onload = quando algo termina de carregar
    // async / await = permite aguardar operações demoradas

    // FileReader = lê arquivos
    let leitor = new FileReader()

    // readAsDataURL = transforma o arquivo em uma URL
    leitor.readAsDataURL (foto.files[0])

    // Executa quando a leitura da foto termina
    leitor.onload = async function () {

    // puter.ai.txt2img = pede para a IA gerar uma imagem
    // await = espera a imagem ficar pronta
    let desenho = await puter.ai.txt2img("Transforme a pessoa desta foto em um personagem de videogame: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido. Fundo totalmente transparente: sem cenário, sem chão e sem sombra.", 
            {
                // Modelo de IA utilizado
                model: "replicate:openai/gpt-image-2.5-flare",

                // Provedor da inteligência artificial
                provider: "openai",

                // Imagem enviada para a IA
                input_image: leitor.result,

                // Qualidade da imagem
                quality: "medium",

                providerOptions:{
                    // Solicita fundo transparente
                    background: "transparent"
                }
            })  

            // Mostra o personagem gerado na tela
            escolherPersonagem('Você', desenho, '#b9b604' )
    } 

}
