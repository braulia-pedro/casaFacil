// Exemplo inicial, pois pagamentos não usam firestore ainda.
// Adapte conforme quiser futuramente.

export function formatarCartao(numero) {
  return numero.replace(/(.{4})/g, "$1 ").trim();
}