// console.log ("Olá, Mundo!");
// estarei buscando os dados da api
const token = "a31b15085f8b0101bbbbe168508824cc"

async function buscarDados() {
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${token}&language=pt-BR&page=1`;
    const response = await fetch (url);
    const data = await response.json ();
    
    // console.log(data);
    
    // sorteo da indicação do filme do dia + corrossel de ate 4 
    const filmesSorteados = [];

    while (filmesSorteados.length < 5) {
        const sorteados = Math.floor (Math.random() * 20);
        const filmeDados = data.results [sorteados];

        if (!filmesSorteados.includes(filmeDados)){
            filmesSorteados.push (filmeDados);
        }
    }

    // Integração no HTML 

    filmesSorteados.forEach(filme => {

        const sugestaoTopo = document.getElementById ("sugestao_topo");
        sugestaoTopo.innerHTML += `<div class="banner">
            <img src="https://image.tmdb.org/t/p/original${filme.backdrop_path}" alt="Cartaz do Filme" class = "cartaz">
            <div class = "instrucao">
            <h1>${filme.title} </h1>
            <h4>Lancamento</h4>
            </div>
         </div>`;
        
    });

    // Lista de recomendação com map()
 
    const listaRecomendacao = data.results.map (movie => `<div class="card">
    <img src="https://image.tmdb.org/t/p/original${movie.poster_path}" alt="Cartaz do Filme" class = "card_cartaz">
    <div class = "instrucao">
    </div>
</div>`).join ('');  

document.getElementById ("recomendacao"). innerHTML = listaRecomendacao;
// console.log (listaRecomendacao)  
}
 buscarDados()