import assert from "node:assert/strict";
import { test } from "node:test";
import { nomeServicoComecaComInfinitivo, sugerirNomeServico } from "../src/features/carta/carta.suggestions.ts";

test("accepts only a known action verb in the infinitive as the first word", () => {
  for (const nome of ["Solicitar declaração", "Emitir carteira", "Consultar processo", "Agendar atendimento"]) {
    assert.equal(nomeServicoComecaComInfinitivo(nome), true, nome);
  }
  for (const nome of ["Solicitação de declaração", "Mulher cidadã", "Familiar responsável", "Cadastro Único", "Inscrever-se no concurso"]) {
    assert.equal(nomeServicoComecaComInfinitivo(nome), false, nome);
  }
});

test("suggests the infinitive for imperative names, keeping the rest as typed", () => {
  assert.equal(sugerirNomeServico("Consulte regularização fundiária"), "Consultar regularização fundiária");
  assert.equal(sugerirNomeServico("  solicite   2ª via do RG "), "solicitar 2ª via do RG");
  assert.equal(sugerirNomeServico("Inscreva-se no concurso"), "Inscrever-se no concurso");
});

test("turns action nouns followed by de/da/do/para into the verb", () => {
  assert.equal(sugerirNomeServico("Emissão de certificado"), "Emitir certificado");
  assert.equal(sugerirNomeServico("Emissão da carteira de estudante"), "Emitir a carteira de estudante");
  assert.equal(sugerirNomeServico("Solicitação para emissão de segunda via"), "Solicitar emissão de segunda via");
  assert.equal(sugerirNomeServico("Agendamento"), "Agendar");
});

test("no suggestion when the name already starts well or is not recognised", () => {
  for (const nome of ["", "Solicitar declaração escolar", "Cadastro Único", "Carteira de estudante", "Consulta"]) {
    const result = sugerirNomeServico(nome);
    if (nome === "Consulta") assert.equal(result, "Consultar");
    else assert.equal(result, null);
  }
});
