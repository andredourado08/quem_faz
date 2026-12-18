# Quem Faz?!

[Abrir a demonstração](https://quem-faz-tau.vercel.app/) · [Buscar profissionais](https://quem-faz-tau.vercel.app/#profissionais) · [Portfólio de André Dourado](https://andrezd.vercel.app/#projetos)

Quem Faz?! é uma demonstração interativa para encontrar e comparar prestadores de serviços em São José do Rio Preto, SP. O visitante pode explorar perfis, consultar preços e disponibilidade, salvar favoritos e simular uma conversa antes de pedir um orçamento.

> **Use dados fictícios.** Os perfis são exemplos. O cadastro, as conversas e os pedidos são simulados no navegador. Nenhuma solicitação chega a um profissional real. Não informe senhas reais, dados pessoais ou documentos.

## Experimente em um minuto

1. [Pesquise por eletricista](https://quem-faz-tau.vercel.app/#profissionais?q=eletricista) e abra o perfil de Cláudia Reis.
2. Salve o perfil nos favoritos e recarregue a página. A seleção continua disponível em [Favoritos](https://quem-faz-tau.vercel.app/#favoritos) no mesmo navegador.
3. Volte à [lista completa](https://quem-faz-tau.vercel.app/#profissionais), selecione dois ou três profissionais e abra a comparação para conferir preços e disponibilidade.
4. Abra um perfil e explore o fluxo de conversa com uma mensagem de teste.

## Como funciona

A aplicação usa HTML, CSS e JavaScript sem etapa de compilação. As telas mudam conforme o trecho depois de `#` no endereço. Isso permite compartilhar uma pesquisa específica e abrir o resultado diretamente.

| Arquivo | O que explorar |
| --- | --- |
| [index.html](index.html) | Estrutura da página e navegação para computador e celular. |
| [assets/js/app.js](assets/js/app.js) | Dados de exemplo, leitura de rotas, filtros, comparação, perfis, favoritos e conversas. |
| [assets/css/static.css](assets/css/static.css) | Estilos das telas, dos cartões de profissionais e dos controles responsivos. |
| [imagens](imagens/) | Marca e ícone do projeto. |

A função `renderProfessionals` combina busca por texto, categoria e região. A seleção para comparação aceita até três perfis. A função `saveState` guarda o estado da demonstração no `localStorage`. Os dados ficam no navegador usado para o teste e não são sincronizados entre aparelhos.

## Executar localmente

Com Python 3 instalado, execute na raiz do repositório o comando abaixo.

```sh
python -m http.server 5500 --bind 127.0.0.1
```

Abra [a página local](http://127.0.0.1:5500/) no navegador. Para reiniciar o teste, limpe os dados desse site no navegador ou use uma nova janela privada.

Esta versão corresponde à demonstração estática da Vercel. Ela dispensa credenciais, banco de dados e servidor de aplicação. As fontes externas podem exigir acesso à internet.

[André Zardini Dourado](https://github.com/andredourado08) · [Licença MIT](LICENSE)

