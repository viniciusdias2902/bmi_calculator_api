# BMI Calculator API

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-lightgrey)](https://expressjs.com/)
[![Jest](https://img.shields.io/badge/Jest-30.x-red)](https://jestjs.io/)
[![Zod](https://img.shields.io/badge/Zod-4.x-blue)](https://zod.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)](https://www.javascript.com/)

> Uma API REST para calcular o Indice de Massa Corporal -- intencionalmente over-engineered para estudar arquitetura de software, padroes de projeto e praticas profissionais de desenvolvimento.

**[Read in English](./README.md)**

---

## Por Que Este Projeto Existe

Este foi meu primeiro projeto com Express.js, e eu fiz uma escolha deliberada: ao inves de construir algo complexo com codigo bagunçado, escolhi construir algo simples com arquitetura de nivel profissional.

A ideia e direta -- **e mais facil aprender conceitos dificeis quando o dominio e simples**. Uma calculadora de IMC nao tem quase nenhuma complexidade de negocio, o que significa que toda minha atencao foi direcionada ao que realmente importa a longo prazo: organizacao de codigo, testabilidade, padroes de projeto e separacao de responsabilidades.

O resultado e um projeto intencionalmente over-engineered para o seu tamanho, mas cada decisao arquitetural aqui mapeia diretamente para padroes usados em sistemas de producao em larga escala.

---

## Padroes de Projeto & Arquitetura

### Arquitetura em Camadas

O codigo esta organizado em quatro camadas distintas, cada uma com uma responsabilidade unica e bem definida. Este e o mesmo estilo arquitetural usado em aplicacoes corporativas -- a diferenca e a escala, nao a estrutura.

```
src/
├── server.js              # Ponto de entrada -- configuracao do Express e bootstrap
├── routes/                # Camada de rotas -- mapeia URLs para controllers
│   └── bmiRoutes.js
├── controllers/           # Camada de controllers -- lida com request/response HTTP
│   └── bmiController.js
├── services/              # Camada de servicos -- logica de negocio pura
│   └── bmiService.js
└── schemas/               # Camada de validacao -- validacao de entrada com Zod
    └── bmiSchema.js
```

**Como uma requisicao flui pelo sistema:**

```
Requisicao do Cliente
        |
        v
    [Routes]  ──>  Decide qual controller lida com esta URL
        |
        v
 [Controller]  ──>  Valida entrada, chama o service, formata resposta HTTP
        |
        v
   [Service]  ──>  Logica de negocio pura -- calcula IMC, retorna categoria
        |
        v
   [Schema]  ──>  (Usado pelo controller) Valida que a entrada esta bem formada
```

Cada camada so conhece a camada diretamente abaixo dela. O service nao faz ideia de que esta sendo chamado a partir de um endpoint HTTP -- e apenas uma funcao que recebe numeros e retorna uma string. Isso o torna trivialmente testavel e reutilizavel.

### Factory Pattern & Injecao de Dependencia

O controller nao e exportado como uma funcao simples. Em vez disso, ele usa um **Factory Pattern** -- uma funcao que *cria* o controller e recebe suas dependencias como parametros:

```js
// A factory aceita uma funcao de servico como dependencia
const createCalculateBmiController = (service) => {
  return (req, res) => {
    // usa 'service' internamente
  };
};
```

```js
// No nivel da rota, o servico concreto e injetado
bmiRouter.get("/calculate", createCalculateBmiController(calculateBmiService));
```

**Por que isso importa:**
- O controller nao importa o service diretamente -- ele o recebe. Isso e **Injecao de Dependencia**.
- Durante os testes, posso passar uma funcao mock ao inves do servico real, isolando o que esta sendo testado.
- Este e o mesmo principio que frameworks como Spring (Java) e NestJS (TypeScript) utilizam em escala muito maior.

### Separacao de Responsabilidades

Cada arquivo tem um unico motivo para mudar:

| Camada | Responsabilidade | Muda quando... |
|--------|-----------------|-----------------|
| **Schema** | Regras de validacao de entrada | Requisitos de validacao mudam |
| **Service** | Logica de calculo do IMC | Regras de negocio mudam (ex: novas categorias) |
| **Controller** | Orquestracao HTTP | Formato de resposta da API muda |
| **Route** | Mapeamento de URLs | Caminhos dos endpoints mudam |

Este e o **Principio da Responsabilidade Unica** aplicado no nivel de modulo.

### Conventional Commits

Todo o historico Git segue o padrao [Conventional Commits](https://www.conventionalcommits.org/), usando prefixos como `feat:`, `refactor:`, `test:` e `docs:` para tornar a evolucao do projeto legivel e rastreavel.

---

## Stack Tecnologica

| Tecnologia | Versao | Funcao |
|------------|--------|--------|
| **Node.js** | 18+ | Runtime JavaScript |
| **Express.js** | 5 | Framework HTTP |
| **Zod** | 4 | Validacao de schemas |
| **Jest** | 30 | Testes unitarios |
| **Nodemon** | 3 | Auto-reload em desenvolvimento |

---

## Como Comecar

**Pre-requisitos:** Node.js 18+

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desenvolvimento (http://localhost:5001)
npm run dev

# Executar testes
npm test

# Executar testes em modo watch
npm run test:watch

# Gerar relatorio de cobertura
npm run test:coverage
```

---

## Referencia da API

### Calcular IMC

**Endpoint:** `GET /bmi/calculate`

**Corpo da Requisicao:**

```json
{
  "weight": 70,
  "height": 1.75
}
```

| Parametro | Tipo | Descricao | Restricoes |
|-----------|------|-----------|------------|
| `weight` | number | Peso em quilogramas | Positivo, max 2 casas decimais |
| `height` | number | Altura em metros | Positivo, max 2 casas decimais |

**Resposta de Sucesso (200):**

```json
{
  "bmi": "Normal weight"
}
```

**Erro de Validacao (400):**

```json
{
  "message": "Validation error",
  "errors": [
    {
      "code": "too_small",
      "minimum": 0,
      "type": "number",
      "path": ["weight"],
      "message": "Number must be greater than 0"
    }
  ]
}
```

### Categorias de IMC (Classificacao OMS)

| Faixa de IMC | Categoria |
|--------------|-----------|
| Abaixo de 18.5 | Underweight (Abaixo do peso) |
| 18.5 -- 24.9 | Normal weight (Peso normal) |
| 25.0 -- 29.9 | Overweight (Sobrepeso) |
| 30.0 -- 34.9 | Obesity Class I (Obesidade Grau I) |
| 35.0 -- 39.9 | Obesity Class II (Obesidade Grau II) |
| 40.0 e acima | Obesity Class III (Obesidade Grau III) |

---

## Testes

Os testes ficam junto aos arquivos fonte e seguem o **padrao AAA** (Arrange, Act, Assert):

- **Testes do service** -- 6 casos de teste cobrindo todas as categorias de IMC com testes unitarios puros (sem necessidade de mocking, ja que o service e uma funcao pura).
- **Testes do controller** -- 2 casos de teste usando dependencias mockadas para testar o comportamento HTTP de forma isolada.

```bash
npm test              # Executar uma vez
npm run test:watch    # Modo watch
npm run test:coverage # Relatorio de cobertura
```

---

## O Que Eu Aprendi Construindo Isso

Este projeto foi um exercicio pratico para entender que **arquitetura nao e sobre o tamanho do projeto -- e sobre os habitos que voce constroi**. Alguns aprendizados especificos:

- **Separacao de responsabilidades compensa imediatamente na testabilidade.** A camada de service foi trivial de testar porque e uma funcao pura sem acoplamento com o framework.
- **Injecao de dependencia nao requer um framework.** Uma simples funcao factory alcanca o mesmo desacoplamento que containers de DI fornecem em ecossistemas maiores.
- **Validacao na fronteira importa.** Usar Zod no nivel do controller significa que a camada de service pode confiar nas suas entradas, mantendo a logica de negocio limpa.
- **Conventional commits transformam o historico do projeto em material de estudo.** Cada commit conta uma historia: comecando de um arquivo monolitico, depois extraindo camadas, adicionando testes e finalmente introduzindo DI.

---

## Licenca

Licenca ISC
