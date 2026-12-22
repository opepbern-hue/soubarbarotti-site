const UF = 'A[CLMP]|BA|CE|DF|ES|GO|M[AGST]|P[ABEIR]|R[JNORS]|S[CEP]|TO';
const ESTADO =
  'Acre|Alagoas|Amapá|Amazonas|Bahia|Ceará|Espírito Santo|Goiás|Maranhão|Mato Grosso(?: do Sul)?|Minas Gerais|Pará|Paraíba|Paraná|Pernambuco|Piauí|Rio de Janeiro|Rio Grande do (?:Norte|Sul)|Rondônia|Roraima|Santa Catarina|São Paulo|Sergipe|Tocantins';
/** "Fulana, SC", "Fulana (SC)", "Fulana/SC", "Fulana - SC" ou "Fulana, Santa Catarina" */
const CIDADE = String.raw`\p{Lu}[\p{L}'’]+(?: (?:d[aeo]s? )?\p{Lu}[\p{L}'’]+){0,3}\s*(?:\(\s*(?:${UF}|${ESTADO})\s*\)|[,/·–-]\s*(?:${UF}|${ESTADO})(?![\p{L}]))`;
const SO_CIDADE = new RegExp(String.raw`^${CIDADE}\s*(?:&|e|·|\||/|–|-)?\s*(?:remoto)?\.?$`, 'iu');
const COMECO = new RegExp(String.raw`(^|[.!?]\s+|\n\s*)(?:Sou|Moro|Vivo|Baseado|Morando) (?:em|de) ${CIDADE}\s*(?:[,.—–-]|e(?= ))?\s*(\p{L})`, 'gu');
const MEIO = new RegExp(String.raw`(?:,?\s*(?:baseado|que mora|morando)|\s+e moro)?\s+(?:em|de) ${CIDADE}`, 'gu');

/** Tira cidade e estado de qualquer texto que venha do admin. A cidade nunca aparece no site. */
export function semCidade(texto: string): string {
  if (SO_CIDADE.test(texto.trim())) return '';
  return texto
    .replace(COMECO, (_, antes: string, letra: string) => antes + letra.toUpperCase())
    .replace(MEIO, '')
    .replace(/,\s*(?=[,.])/g, '')
    .replace(/[ \t]+([.,])/g, '$1')
    .trim();
}

/** Tira as marcas [PREENCHER: …] do que vai para o público. `vazio` = não sobrou texto, ou ainda falta uma parte. */
export function semRascunho(texto: string): { texto: string; vazio: boolean } {
  const limpo = texto.replace(/\[PREENCHER[^\]]*\]/g, '').replace(/[ \t]{2,}/g, ' ').trim();
  return { texto: limpo, vazio: !limpo || /\[PREENCHER/.test(texto) };
}
