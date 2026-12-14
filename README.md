# Vozes de Crateús — Espaço Seguro de Relatos, Apoio & Cidadania

Plataforma comunitária acolhedora e segura voltada para a comunidade de **Crateús (CE)** e região dos Inhamuns, permitindo o compartilhamento consciente de relatos sobre violência, abuso e injustiça, com publicação anônima, moderação cívica, reações de solidariedade, central de direitos e canais oficiais de assistência.

---

## 💻 Como Abrir e Rodar no Visual Studio Code (VS Code)

O projeto já vem pré-configurado com a pasta `.vscode/` e o arquivo `vozes-de-crateus.code-workspace` para funcionar sem erros ou avisos:

1. **Pré-requisito**: Tenha o [Node.js (versão LTS)](https://nodejs.org/) instalado no computador.
2. **Abrir no VS Code**:
   - Extraia os arquivos (ou clone do GitHub).
   - No VS Code, clique em **Arquivo → Abrir Pasta...** (`File → Open Folder...`) e selecione a pasta do projeto (ou dê dois cliques em `vozes-de-crateus.code-workspace`).
3. **Configurar a chave da IA (opcional)**:
   - Crie um arquivo chamado `.env.local` na raiz do projeto (copiando o `.env.example`).
   - Insira sua chave gratuita do [Google AI Studio](https://aistudio.google.com/app/apikey):
     ```env
     GEMINI_API_KEY="SUA_CHAVE_AQUI"
     ```
4. **Instalar e Rodar (3 formas fáceis)**:
   - **Pelo Terminal do VS Code** (`Ctrl + '`):
     ```bash
     npm install
     npm run dev
     ```
   - **Ou usando o atalho F5 no VS Code**: Após rodar `npm install` uma única vez, basta pressionar **`F5`** para iniciar o servidor e abrir o navegador automaticamente em `http://localhost:3000`.
   - **Ou no Windows com 1 clique**: Dê dois cliques no arquivo **`iniciar.bat`** na pasta do projeto — ele cria o `.env.local`, instala as dependências e inicia o site automaticamente.

---

## 🟣 Como Abrir no Microsoft Visual Studio (2022+)

Se você utiliza o **Visual Studio 2022** (com suporte a JavaScript/TypeScript):

1. Abra o **Visual Studio** e clique em **Abrir um projeto ou uma solução**.
2. Selecione o arquivo **`vozes-de-crateus.esproj`** na raiz do projeto.
3. No terminal integrado (`Ctrl + '`), execute `npm install` na primeira vez.
4. Pressione **`F5`** ou clique no botão **Iniciar (▶)** para rodar em `http://localhost:3000`.

---

## 🛠️ Comandos Disponíveis no Terminal

| Comando | Descrição |
| :--- | :--- |
| `npm install` | Instala todas as dependências do projeto |
| `npm run dev` | Inicia o servidor local de desenvolvimento em `http://localhost:3000` |
| `npm run build` | Gera os arquivos otimizados para produção na pasta `dist/` |
| `npm run preview` | Visualiza localmente a versão final compilada |
| `npm run lint` | Verifica erros de TypeScript em todo o projeto |

---

## 🌟 Principais Recursos da Plataforma

- **Publicação 100% Anônima & Proteção da Vítima**: Anonimização segura, desvinculando o relato público da identidade cadastrada.
- **Moderação Comunitária & Painel Administrativo**: Fila de aprovação/rejeição de relatos, gestão de denúncias de conteúdo, governança de categorias e usuários.
- **Seletor de Perfil Rápido (Demo)**: Botão no topo para alternar facilmente entre visualização como *Moderador/Admin*, *Cidadão* ou *Visitante*.
- **Filtros por Cidade e Categoria**: Crateús (CE) e municípios vizinhos dos Inhamuns.
- **Reações de Solidariedade Empáticas**: *Solidariedade (🤝)*, *Força (✊)*, *Não está só (🕊️)* e *Voz ouvida (👂)*.
- **Central de Ajuda & Telefones Oficiais de Crateús**: Delegacia Regional, DDM Crateús, PM (190), SAMU (192), Defensoria Pública, CREAS, Conselho Tutelar, Disque 180 e Disque 100.
- **Orientação com IA (Google Gemini)**: Tira-dúvidas acolhedor sobre direitos e procedimentos em Crateús.
- **Botão de Saída Rápida (Esc)**: Redirecionamento instantâneo para página neutra.
