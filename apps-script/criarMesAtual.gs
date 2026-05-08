/**
 * Sistema Inteligente de Controle de Estoque
 * Autor: Cleber Xavier
 *
 * Descrição:
 * Criação automática de abas diárias
 * para controle operacional da panificadora.
 *
 * Funcionalidades:
 * - Criação automática de abas
 * - Estrutura por setores
 * - Inserção automática de produtos
 * - Ocultação de abas antigas
 * - Exibição do dia atual
 */
 
 function criarMesAtual() {

  const ss =
  SpreadsheetApp.getActiveSpreadsheet();

  const hoje =
  new Date();

  const diasSemana = [

    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado"

  ];

  const nomeAba =

    Utilities.formatDate(
      hoje,
      Session.getScriptTimeZone(),
      "dd/MM"
    ) +

    " - " +

    diasSemana[
      hoje.getDay()
    ];
	
	  const setores = {

    "PADARIA": [

      "Açucar",
      "Chocolate 50%",
      "Creme de confeiteiro",
      "Fermento p/pão",
      "Gordura p/ fritura",
      "Leite liquido integral Piracanjuba",
      "Leite pó aurora",
      "Leite pó ccgl",
      "Margarina balde",
      "Milharina",
      "Mistura condensado",
      "Óleo",
      "Ovo",
      "Reforçador Padeiro",
      "Sal"

    ],

    "CONFEITARIA": [

      "Açucar",
      "Chocolate 50%",
      "Creme de leite",
      "Fermento bolo",
      "Leite condensado Piracanjuba",
      "Leite pó aurora",
      "Leite pó ccgl",
      "Maionese",
      "Margarina balde",
      "Milharina",
      "Mistura condensado",
      "Óleo",
      "Ovo",
      "Sal",
      "Doce de leite",
      "Goiaba",
      "Leite de coco",
      "Barra de chocolate preto",
      "Achocolatado",
      "Milho",
      "Tapioca",
      "Chantilly",
      "Volumex"

    ],

    "SALGADARIA": [

      "Açucar",
      "Creme de confeiteiro",
      "Creme de leite",
      "Fermento p/pão",
      "Gordura p/ fritura",
      "Leite pó aurora",
      "Leite pó ccgl",
      "Margarina balde",
      "Margarina folhada",
      "Óleo",
      "Ovo",
      "Sal",
      "Azeite"

    ],

    "LANCHONETE": [

      "Açucar",
      "Creme de leite",
      "Flocão arroz",
      "Flocão milho",
      "Leite condensado Piracanjuba",
      "Leite pó aurora",
      "Leite pó ccgl",
      "Maionese",
      "Milharina",
      "Mistura condensado",
      "Óleo",
      "Ovo",
      "Sal",
      "Café",
      "Azeite"

    ],

    "COZINHA": [

      "Arroz",
      "Creme de leite",
      "Flocão milho",
      "Macarrão",
      "Maionese",
      "Milharina",
      "Óleo",
      "Ovo",
      "Sal",
      "Ketchup",
      "Azeite",
      "Feijão"

    ]

  };
  
    let aba =
  ss.getSheetByName(nomeAba);

  if (!aba) {

    aba =
    ss.insertSheet(nomeAba);

    let linha = 1;

    aba.getRange(linha,1)
      .setValue(nomeAba)
      .setFontWeight("bold")
      .setFontSize(14);

    linha += 2;

    for (const setor in setores) {

      aba.getRange(linha,1)
        .setValue(
          "Produtos: " + setor
        )
        .setFontWeight("bold");

      aba.getRange(linha,2)
        .setValue("QUANTIDADE")
        .setFontWeight("bold");

      linha++;

      setores[setor]
      .forEach(produto => {

        aba.getRange(linha,1)
          .setValue(produto);

        linha++;

      });

      linha += 2;

    }

    aba.setColumnWidth(1,320);
    aba.setColumnWidth(2,120);

  }

  // OCULTA ABAS ANTIGAS
  const abas =
  ss.getSheets();

  abas.forEach(a => {

    if (
      a.getName().includes("/") &&
      a.getName() !== nomeAba
    ) {

      a.hideSheet();

    }

  });

  // MOSTRA ABA ATUAL
  aba.showSheet();

  ss.setActiveSheet(aba);

}