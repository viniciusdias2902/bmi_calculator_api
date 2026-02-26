# BMI Calculator API

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-lightgrey)](https://expressjs.com/)
[![Jest](https://img.shields.io/badge/Jest-30.x-red)](https://jestjs.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)](https://www.javascript.com/)

Uma API REST que calcula o Indice de Massa Corporal (IMC) com base no peso e altura. Construida como meu primeiro projeto com Express.js, com foco em codigo limpo, separacao de responsabilidades e boas praticas do mercado.

---

## Sobre Este Projeto

Este projeto representa meus primeiros passos no desenvolvimento backend com Express.js. Como estudante de Ciencia da Computacao, optei por construir uma API simples, mas com uma arquitetura solida, para demonstrar compreensao de conceitos fundamentais que escalam para aplicacoes maiores:

- **Arquitetura em Camadas** - Separacao clara entre rotas, controladores, servicos e validacao
- **Desenvolvimento Orientado a Testes** - Testes unitarios com Jest para garantir confiabilidade
- **Validacao de Entrada** - Validacao robusta usando Zod para tratar casos extremos corretamente
- **Tratamento de Erros** - Respostas de erro consistentes seguindo as melhores praticas de API

O objetivo nao foi apenas fazer funcionar, mas entender *por que* uma boa arquitetura importa - mesmo para projetos simples.

---

## Stack Tecnologica

- **Runtime:** Node.js 18+
- **Framework:** Express.js 5
- **Validacao:** Zod 4
- **Testes:** Jest 30
- **Desenvolvimento:** Nodemon

---

## Como Comecar

### Pre-requisitos

- Node.js 18 ou superior instalado

### Instalacao

```bash
npm install
```

### Executando o Servidor

```bash
npm run dev
```

O servidor iniciara em `http://localhost:5001`

### Executando os Testes

```bash
npm test
```

---

## Referencia da API

### Calcular IMC

Calcula a categoria de IMC com base no peso (kg) e altura (m).

**Endpoint:** `GET /bmi/calculate`

**Corpo da Requisicao (JSON):**

```json
{
  "weight": 70,
  "height": 1.75
}
```

**Resposta de Sucesso (200):**

```json
{
  "bmi": "Normal weight"
}
```

**Resposta de Erro (400):**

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

### Parametros

| Parametro | Tipo   | Descricao           | Requisitos                       |
|-----------|--------|---------------------|-----------------------------------|
| weight    | number | Peso em quilogramas | Positivo, maximo 2 casas decimais |
| height    | number | Altura em metros    | Positivo, maximo 2 casas decimais |

---

## Categorias de IMC

| Faixa de IMC    | Categoria         |
|-----------------|-------------------|
| Abaixo de 18.5  | Underweight       |
| 18.5 - 24.9     | Normal weight     |
| 25.0 - 29.9     | Overweight        |
| 30.0 - 34.9     | Obesity Class I   |
| 35.0 - 39.9     | Obesity Class II  |
| 40.0 e acima    | Obesity Class III |

---

## Arquitetura

Este projeto segue um padrao de **arquitetura em camadas** comumente usado em aplicacoes Node.js. Cada camada tem uma responsabilidade unica e bem definida:

```
src/
├── server.js           # Ponto de entrada, configuracao do Express
├── routes/             # Definicoes de rotas - mapeia URLs para controladores
├── controllers/       # Tratamento de requisicoes/respostas - a "cola"
├── services/          # Logica de negocio - funcoes puras, faceis de testar
└── schemas/           # Validacao de entrada - esquemas Zod
```

### Por Que Esta Arquitetura?

1. **Testabilidade** - Cada camada pode ser testada independentemente. Servicos contem funcoes puras sem efeitos colaterais, ideais para testes unitarios.

2. **Manutenibilidade** - Mudancas em uma camada nao se propagam por todo o codigo. Quer mudar a biblioteca de validacao? Apenas a camada de esquema precisa ser atualizada.

3. **Legibilidade** - Novos desenvolvedores podem rapidamente entender onde procurar funcionalidade especifica.

4. **Escalabilidade** - Este padrao escala bem. A medida que a aplicacao cresce, voce pode adicionar mais camadas (ex: repositorios, middleware) sem restructurar.

---

## Testes

Este projeto inclui testes unitarios usando **Jest**. A camada de servico esta totalmente testada, cobrindo todas as categorias de IMC:

- Underweight (Abaixo do peso)
- Normal weight (Peso normal)
- Overweight (Sobrepeso)
- Obesity Class I, II e III (Obesidade Classe I, II e III)

Execute os testes com:

```bash
npm test           # Executa os testes uma vez
npm run test:watch # Executa os testes em modo watch
npm run test:coverage # Ver relatorio de cobertura
```

---

## Aprendizados

Atraves deste projeto, aprendi:

- Como estruturar uma aplicacao Node.js/Express
- A importancia da validacao de entrada
- Como escrever testes unitarios significativos
- Principios de design de APIs RESTful
- Melhores praticas de tratamento de erros
- Trabalhando com bibliotecas externas (Express, Zod, Jest)

---

## Licenca

Licenca ISC

---

## Leia em Ingles

[Read this README in English](./README.md)
