/**
 * Sistema Inteligente de Controle de Estoque
 * Autor: Cleber Xavier
 *
 * Descrição:
 * Atualiza automaticamente os produtos
 * das abas futuras mantendo a estrutura
 * operacional padronizada.
 *
 * Funcionalidades:
 * - Atualização automática de produtos
 * - Preservação de quantidades
 * - Correção de estrutura
 * - Padronização operacional
 */
 
 function atualizarAbasFuturas() {

  const ss =
  SpreadsheetApp.getActiveSpreadsheet();

  const hoje =
  new Date();
  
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
  
    const abas =
  ss.getSheets();

  abas.forEach(aba => {

    const nome =
    aba.getName();

    if (
      !nome.includes("/")
    ) return;

    const dados =
    aba.getDataRange()
      .getValues();

    const quantidades = {};

    let setorAtual = "";

    // SALVA QUANTIDADES EXISTENTES
    dados.forEach(linha => {

      const produto =
      String(linha[0]).trim();

      const qtd =
      linha[1];

      if (!produto) return;

      if (
        produto.includes("Produtos:")
      ) {

        setorAtual =
        produto
          .replace("Produtos:","")
          .trim();

        return;

      }

      if (
        qtd !== "" &&
        qtd !== null
      ) {

        quantidades[
          setorAtual +
          "|" +
          produto.toUpperCase()
        ] = qtd;

      }

    });

    // LIMPA ABA
    aba.clear();

    let linha = 1;

    aba.getRange(linha,1)
      .setValue(nome)
      .setFontWeight("bold")
      .setFontSize(14);

    linha += 2;

    // RECONSTRÓI ESTRUTURA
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

        const chave =
          setor +
          "|" +
          produto.toUpperCase();

        if (
          quantidades[chave]
        ) {

          aba.getRange(linha,2)
            .setValue(
              quantidades[chave]
            );

        }

        linha++;

      });

      linha += 2;

    }

    aba.setColumnWidth(1,320);
    aba.setColumnWidth(2,120);

  });

  SpreadsheetApp.getUi().alert(
    "Abas futuras atualizadas!"
  );

}