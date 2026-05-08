function onOpen() {

  SpreadsheetApp.getUi()

    .createMenu("Depósito")

    .addItem(
      "Enviar para Principal",
      "enviarParaPrincipal"
    )

    .addToUi();

}
