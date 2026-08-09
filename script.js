// console.log ("Olá, Mundo!");
// estarei buscando os dados da api
const token = "a31b15085f8b0101bbbbe168508824cc"

async function buscarDados() {
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${token}&language=pt-BR&page=1`;
    const response = await fetch (url);
    const data = await response.json ();

    
    // sorteo da indicação do filme do dia
    const filmesSorteados = [];

    while (filmesSorteados.length < 5) {
        const sorteados = Math.floor (Math.random() * 20);
        const filmeDados = data.results [sorteados];

        if (!filmesSorteados.includes(filmeDados)){
            filmesSorteados.push (filmeDados);
        }
        console.log(filmeDados);
    }

    filmesSorteados.forEach(filme => {

        const sugestaoTopo = document.getElementById ("sugestao_topo");
        sugestaoTopo.innerHTML = `<div class="banner">
            <img src="https://image.tmdb.org/t/p/original${filme.backdrop_path} " alt="Cartaz do Filme" class="cartaz">
            <h1 class="titulo_principal">${filme.title}</h1>
            <p class="descricao">${filme.overview}</p>
         </div>`;
        
    });


}
 buscarDados()