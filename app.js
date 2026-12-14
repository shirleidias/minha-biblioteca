import { supabase } from './supabase.js';

async function carregarLivros() {
  const lista = document.getElementById('lista-livros');

  if (!lista) return;

  lista.textContent = 'Carregando livros...';

  try {
    const { data, error } = await supabase
      .from('livros')
      .select('*');

    if (error) {
      lista.textContent = 'Erro ao carregar: ' + error.message;
      return;
    }

    lista.replaceChildren();

    if (!data || data.length === 0) {
      lista.textContent = 'Ainda não há livros cadastrados.';
      return;
    }

    data.forEach((livro) => {
      const cartao = document.createElement('article');
      cartao.className = 'cartao';

      const titulo = document.createElement('h3');
      titulo.textContent = livro.titulo || 'Título não informado';

      const autor = document.createElement('p');
      autor.textContent = livro.autor || 'Autor não informado';

      cartao.append(titulo, autor);

      if (livro.capa_url) {
        const capa = document.createElement('img');
        capa.src = livro.capa_url;
        capa.alt = 'Capa de ' + livro.titulo;
        capa.style.maxWidth = '150px';
        cartao.prepend(capa);
      }

      lista.appendChild(cartao);
    });

  } catch (erro) {
    lista.textContent = 'Erro na conexão: ' + erro.message;
    console.error(erro);
  }
}

carregarLivros();
