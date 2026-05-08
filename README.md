# Sistema Inteligente de Controle de Estoque e Business Intelligence para Panificadora

Sistema desenvolvido para automatizar o controle operacional de estoque de uma panificadora utilizando Google Sheets, Google Apps Script e Power BI.

O projeto permite controle diário de saída de produtos por setor através de tablets, sincronização automática para uma base central e visualização analítica em dashboards no Power BI.

---

# Objetivo

Automatizar o controle operacional de estoque e transformar dados do dia a dia em informações estratégicas para análise de consumo, tomada de decisão e gestão operacional.

---

# Funcionalidades

## Controle Operacional

- Controle diário de saída de produtos
- Separação por setores
- Lançamento via tablet
- Estrutura automatizada de abas diárias
- Ocultação automática de abas antigas

## Automação

- Criação automática de planilhas diárias
- Atualização automática de produtos
- Sincronização entre planilhas
- Tratamento de dados
- Correção automática de inconsistências
- Prevenção de duplicação de registros

## Banco de Dados

- Base centralizada
- Atualização inteligente
- Histórico operacional
- Estrutura pronta para Business Intelligence

## Business Intelligence

- Integração com Power BI
- Dashboards operacionais
- Análise de consumo
- Comparação por setores
- Evolução temporal
- Indicadores gerenciais

---

# Setores Controlados

- Padaria
- Confeitaria
- Salgadaria
- Lanchonete
- Cozinha

---

# Configuração

Antes de utilizar o sistema, configure o ID da sua planilha principal no arquivo:

`apps-script/enviarParaPrincipal.gs`

Substitua:

const ID_PLANILHA = "SUA_PLANILHA_ID";


pelo ID real da sua planilha Google Sheets principal.

---

# Tecnologias Utilizadas

* Google Sheets
* Google Apps Script
* JavaScript
* Power BI
* Automação de dados
* Business Intelligence

---

# Arquitetura do Sistema

```text
TABLET
   ↓
GOOGLE SHEETS
   ↓
BASE_DADOS
   ↓
POWER BI
```

---

# Fluxo Operacional

1. Operador preenche as quantidades no tablet
2. Dados são enviados para a planilha principal
3. Banco de dados é atualizado automaticamente
4. Power BI consome os dados
5. Dashboards são atualizados

---

# Estrutura dos Scripts

## criarMesAtual.gs

Responsável por:

* Criar abas automáticas
* Criar estrutura dos setores
* Inserir produtos automaticamente
* Exibir somente o dia atual

## atualizarAbasFuturas.gs

Responsável por:

* Atualizar produtos das abas futuras
* Preservar quantidades já preenchidas
* Atualizar estrutura operacional

## enviarParaPrincipal.gs

Responsável por:

* Sincronizar dados para a base central
* Atualizar registros sem duplicação
* Atualizar dashboards automaticamente

## reconstruirAbasConformeArrays.gs

Responsável por:

* Corrigir inconsistências
* Reorganizar planilhas conforme arrays oficiais
* Preservar quantidades
* Corrigir duplicações

## dashboard.gs

Responsável por:

* Atualizar dashboards internos
* Consolidar indicadores operacionais

---

# Dashboards Power BI

Exemplos de análises implementadas:

* Consumo por setor
* Consumo por produto
* Produto x setor
* Evolução diária
* Evolução semanal
* Evolução mensal
* Evolução anual
* Ranking de consumo
* Indicadores operacionais

---

# Possíveis Evoluções

* Controle de estoque mínimo
* Alertas automáticos
* Custos por setor
* Dashboard online
* Integração com banco SQL
* API REST
* Aplicativo web
* Previsão de consumo com IA

---

# Aplicação Real

Projeto aplicado em ambiente operacional real de panificadora para controle diário de estoque e apoio à tomada de decisão.

---

# Autor

Cleber Xavier

* Bacharel em Ciências Atmosféricas
* Bacharel Interdisciplinar em Ciências da Terra
* Pós-graduando em Topografia e Sensoriamento Remoto
* Desenvolvedor do plugin SEBAL Tools para QGIS

---

# Imagens do Sistema

## Dashboard Operacional Google Sheets

![Dashboard Google Sheets](docs/dashboard-google-sheets.png)

## Controle Operacional via Tablet

![Controle Tablet](docs/controle-tablet.png)

## Dashboard Analítico Power BI

![Power BI](docs/dashboard-powerbi.png)

---

# Licença

Projeto desenvolvido para fins educacionais, operacionais e de automação de processos.


