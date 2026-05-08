/**
 * Sistema Inteligente de Controle de Estoque
 * Autor: Cleber Xavier
 *
 * Descrição:
 * Atualiza dashboards internos
 * e registra sincronizações.
 */

function atualizarDashboardPrincipal() {

  const ss =
  SpreadsheetApp.getActiveSpreadsheet();

  const dashboard =
  ss.getSheetByName(
    "Dashboard_Semanal"
  );

  if (!dashboard) return;

  dashboard.getRange("A1")
    .setValue(
      "Última atualização:"
    );

  dashboard.getRange("B1")
    .setValue(new Date());

}

