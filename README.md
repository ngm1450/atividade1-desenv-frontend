# E‑Commerce — Login & Cadastro (HTML • CSS • JS)

Mini-sistema front-end que simula o fluxo básico de login e cadastro de novo usuário de um e‑commerce.

Disciplina: Desenvolvedor Fronts-End (PRTI)

Aluno: Nícolas Georgeos Mantzos

Matrícula: 2025200254

---

## Estrutura do projeto

```
ecommerce-login-cadastro/
├── index.html     # Página única com as páginas de Login, Cadastro e Bem-vindo
├── styles.css     # Estilos customizados 
└── script.js      # Lógica de navegação entre views, validações e máscaras simples
```

---

## Como executar

1. Faça o download dos arquivos ou do ZIP.
2. Abra o `index.html` no navegador.  
   Não é necessário servidor — é um projeto estático.
3. Opcional: use uma extensão como “Live Server” (VS Code) para auto-recarregar.

> Requisito de internet: o projeto usa CDNs do Bootstrap e Bootstrap Icons. Para rodar offline, substitua os links por arquivos locais.

---

## Funcionalidades

### 1) Tela de Login
- Campos: Usuário e Senha.
- Botões:
  - Confirmar: ao clicar, exibe a tela com a mensagem “Seja Bem Vindo!” (mostra o nome digitado).
  - Cadastrar Novo Usuário: navega para o formulário de cadastro.

### 2) Tela de Cadastro de Novo Usuário
- Campos:
  - Dados pessoais: Nome, CPF, E‑mail, Profissão, Data de Nascimento.
  - Endereço: Logradouro, Número, Quadra, Lote, Bairro, CEP, Cidade (select), Estado (select).
- Botão “Salvar”: volta ao login e mostra um aviso de sucesso (*não processa dados*).
- Validação visual dos campos obrigatórios (sem submit real).
- Máscaras simples para CPF e CEP no front-end.

---

## Layout e UI/UX

- Bootstrap 5 para grid/responsividade e componentes.
- Bootstrap Icons para ícones (ex.: entrar, salvar, voltar).
- Cartão central com lateral de marca, gradiente de fundo, sombras e animações sutis.
- Inputs e botões com cantos arredondados e foco/feedback acessível.

---

## Tecnologias e bibliotecas

- HTML5, CSS3, JavaScript (Vanilla).
- [Bootstrap 5] e [Bootstrap Icons] via CDN.
- Sem dependências de build.

---

## Customizações rápidas

- Cores/tema: edite variáveis no início do `styles.css` (`--brand`, `--brand-2` etc.).
- Lista de cidades/estados: altere as `<option>` no `index.html` (ids `cidade` e `estado`).
- Ícone/branding: troque o `<i class="bi ...">` da *brand-circle* em `index.html`.
- Mensagens: busque por `flash("success", "...")` em `script.js`.

---

