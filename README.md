# Redis + Node.js - Caso de Estudo

> **Primeiro commit de 2026!**  
> Começando o ano com consistência e aprendizado.

---

## Sobre o Projeto

Este é um **projeto de estudos** criado para explorar a integração entre **Node.js** e **Redis**, duas tecnologias poderosas do ecossistema backend.

A ideia surgiu durante meu aprendizado de Redis — queria entender na prática como usar um banco de dados em memória com Node.js, e nada melhor que colocar a mão na massa!

### O que o projeto faz?

Uma aplicação CLI (Command Line Interface) interativa que permite:

- **Adicionar** chaves e valores no Redis
- **Validar** entradas vazias (com recursividade para re-perguntar)
- **Verificar** se uma chave já existe antes de sobrescrever
- **Gerenciar** conexões adequadamente (connect/quit)
- **Adicionar múltiplas chaves** em uma única execução

---

## Tecnologias Utilizadas

- **Node.js** (v22+) - Runtime JavaScript
- **Redis** (v5.10.0) - Banco de dados em memória
- **pnpm** - Gerenciador de pacotes moderno (estou migrando do npm!)
- **prompt-sync** - Para entrada interativa no terminal
- **dotenv** - Gerenciamento de variáveis de ambiente

---

## Estrutura do Projeto

```
/redis-project
├── src/
│   ├── config/
│   │   └── redis.js       # Configuração e conexão com Redis
│   └── index.js           # Lógica principal da aplicação
├── .env                   # Variáveis de ambiente (não commitado)
├── .env.example           # Exemplo de variáveis de ambiente
├── .gitignore
├── package.json
├── pnpm-lock.yaml
└── README.md
```

---

## Como Rodar o Projeto

### Pré-requisitos

1. **Node.js** instalado (versão 14 ou superior)
2. **Redis** rodando localmente (porta padrão 6379)
   - No Windows: [Download Redis](https://github.com/microsoftarchive/redis/releases)
   - No Mac: `brew install redis && brew services start redis`
   - No Linux: `sudo apt install redis-server && sudo service redis-server start`
3. **pnpm** instalado globalmente:
   ```bash
   npm install -g pnpm
   ```

### Instalação

1. Clone ou baixe o projeto
2. Instale as dependências:
   ```bash
   pnpm install
   ```
3. Crie um arquivo `.env` na raiz do projeto com a seguinte variável:
   ```env
   REDIS_URL=redis://localhost:6379
   ```
   Se o Redis estiver rodando em outra porta ou host, ajuste a URL conforme necessário.

### Execução

Rode o projeto em modo desenvolvimento:

```bash
pnpm dev
```

Ou use o comando start:

```bash
pnpm start
```

---

## Como Usar

Ao executar o projeto, você verá prompts interativos:

```
Digite o nome da Chave: usuario
Digite o valor da Chave: Lucas

Chave: usuario e Valor: Lucas

Deseja adicionar mais uma chave? (s/n)
Digite s para sim e n para nao: n
```

Se tentar adicionar uma chave que já existe:

```
Chave ja existe! Deseja atualizar o valor? (s/n)
Digite s para sim e n para nao: s
```

Se deixar algum campo vazio:

```
Chave ou Valor nao pode ser vazio. Tente novamente.
```

Para sair do programa a qualquer momento, digite no campo da chave:

```
Digite o nome da Chave: sair
Encerrando programa...
Conexao com Redis encerrada.
```

> **Dica:** Você pode usar `sair`, `exit` ou `q` para encerrar o programa.

---

## Licença

AGPL-3.0 License

---

**Feito com café e consistência por [Lucas Vida](https://www.lucasvida.com)**  
*Primeiro commit de 2026 - A constância vence a intensidade!*