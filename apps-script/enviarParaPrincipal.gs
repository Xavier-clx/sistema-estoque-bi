function enviarParaPrincipal() {

  const ID_PLANILHA =
  "SUA_PLANILHA_ID";

  const ssLocal =
  SpreadsheetApp.getActiveSpreadsheet();

  const aba =
  ssLocal.getActiveSheet();

  const nomeAba =
  aba.getName();

  if (!nomeAba.includes("/")) {

    SpreadsheetApp.getUi().alert(
      "Abra uma aba diária válida."
    );

    return;

  }

  const ssPrincipal =
  SpreadsheetApp.openById(ID_PLANILHA);

  const base =
  ssPrincipal.getSheetByName("Base_Dados");

  const dadosBase =
  base.getDataRange().getValues();

  for (
    let i = dadosBase.length - 1;
    i >= 1;
    i--
  ) {

    const abaOrigem =
    dadosBase[i][6];

    if (abaOrigem === nomeAba) {

      base.deleteRow(i + 1);

    }

  }

  const ultimaLinha =
  aba.getLastRow();

  const valores =
  aba.getRange(
    1,
    1,
    ultimaLinha,
    2
  ).getValues();

  let setorAtual = "";

  const enviar = [];

  valores.forEach(linha => {

    const produto =
    String(linha[0]).trim();

    const quantidade =
    linha[1];

    if (!produto) return;

    if (produto.includes("PADARIA")) {
      setorAtual = "PADARIA";
      return;
    }

    if (produto.includes("CONFEITARIA")) {
      setorAtual = "CONFEITARIA";
      return;
    }

    if (produto.includes("SALGADARIA")) {
      setorAtual = "SALGADARIA";
      return;
    }

    if (produto.includes("LANCHONETE")) {
      setorAtual = "LANCHONETE";
      return;
    }

    if (produto.includes("COZINHA")) {
      setorAtual = "COZINHA";
      return;
    }

    const qtd =
    parseFloat(
      String(quantidade)
      .replace(",", ".")
      .trim()
    );

    if (
      !isNaN(qtd) &&
      qtd > 0
    ) {

      const dataTexto =
      nomeAba.split(" - ")[0];

      const [dia, mes] =
      dataTexto.split("/");

      const dataRegistro =
      new Date(
        new Date().getFullYear(),
        mes - 1,
        dia
      );

      enviar.push([

        dataRegistro,

        produto,

        setorAtual,

        qtd,

        Utilities.formatDate(
          dataRegistro,
          Session.getScriptTimeZone(),
          "MMM"
        ),

        dataRegistro.getFullYear(),

        nomeAba

      ]);

    }

  });

  if (enviar.length === 0) {

    SpreadsheetApp.getUi().alert(
      "Nenhuma quantidade encontrada."
    );

    return;

  }

  base.getRange(
    base.getLastRow() + 1,
    1,
    enviar.length,
    7
  ).setValues(enviar);

  aba.getRange("D1")
    .setValue(
      "Última sincronização:"
    );

  aba.getRange("E1")
    .setValue(new Date());

  atualizarDashboardPrincipal();

  SpreadsheetApp.getUi().alert(
    "Dados enviados com sucesso!"
  );

}