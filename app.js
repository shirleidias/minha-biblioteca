import { supabase } from './supabase.js';

async function carregarLivros() {
  const lista = document.getElementById('lista-livros');

  if (!lista) return;

  lista.textContent = 'Carregando livros...';

  const { data, error } = await supabase
    .from('livros')
    .select('*')
    .order('criado_em', { ascending: false });

  if (error) {
    lista.textContent = 'Não foi possível carregar os livros.';
    console.error(error);
    return;
  }

  lista.replaceChildren();

  if (data.length === 0) {
    lista.textContent = 'Ainda não há livros cadastrados.';
    return;
  }

  data.forEach((livro) => {
    const cartao = document.createElement('article');
    const titulo = document.createElement('h3');
    const autor = document.createElement('p');

    titulo.textContent = livro.titulo || 'Título não informado';
    autor.textContent = livro.autor || 'Autor não informado';

    cartao.append(titulo, autor);

    if (livro.capa_url) {
      const capa = document.createElement('img');
      capa.src = livro.capa_url;
      capa.alt = `Capa de ${livro.titulo}`;
      capa.style.maxWidth = '150px';
      cartao.prepend(capa);
    }

    lista.appendChild(cartao);
  });
}

carregarLivros();
