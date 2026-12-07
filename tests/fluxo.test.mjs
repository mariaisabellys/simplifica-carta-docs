import assert from "node:assert/strict";
import { test } from "node:test";
import { adjacentSteps, getStep, guideSteps, readFluxo, withFluxo } from "../src/features/fluxo/fluxo.ts";
import { getBreadcrumbTrail } from "../src/app/breadcrumbs.ts";

test("flow is read from ?origem and defaults to explore", () => {
  assert.equal(readFluxo("?origem=guia"), "guia");
  for (const search of ["", "?origem=etapas", "?origem=x", "?etapa=1"]) assert.equal(readFluxo(search), "etapas");
});

test("quick flow skips Organizar informações; explore keeps all four steps", () => {
  assert.deepEqual(guideSteps("guia").map((step) => step.id), ["identificar", "elaborar", "publicar"]);
  assert.deepEqual(guideSteps("etapas").map((step) => step.id), ["identificar", "organizar", "elaborar", "publicar"]);
});

test("next and previous steps follow the flow and keep it in the link", () => {
  assert.equal(adjacentSteps("identificar", "guia").next.href, "/formulario-carta?origem=guia");
  assert.equal(adjacentSteps("elaborar", "guia").previous.href, "/diagnostico?origem=guia");
  assert.equal(adjacentSteps("elaborar", "guia").next.href, "/tutorial-paraiba-digital?etapa=1&origem=guia");
  assert.equal(adjacentSteps("identificar", "etapas").next.href, "/organizar-informacoes");
  assert.equal(adjacentSteps("elaborar", "etapas").previous.href, "/organizar-informacoes");
  assert.equal(adjacentSteps("identificar", "guia").previous, undefined);
});

test("withFluxo only tags links on the quick flow and never the home page", () => {
  assert.equal(withFluxo("/previa", "guia"), "/previa?origem=guia");
  assert.equal(withFluxo("/previa", "etapas"), "/previa");
  assert.equal(withFluxo("/", "guia"), "/");
});

test("breadcrumb skips Explorar por etapas on the quick flow", () => {
  assert.deepEqual(getBreadcrumbTrail("/formulario-carta", "guia").map((item) => item.href), ["/", "/formulario-carta"]);
  assert.deepEqual(getBreadcrumbTrail("/formulario-carta", "etapas").map((item) => item.href), ["/", "/explorar-por-etapas", "/formulario-carta"]);
  assert.deepEqual(getBreadcrumbTrail("/explorar-por-etapas", "guia").map((item) => item.href), ["/", "/explorar-por-etapas"]);
});

test("cada etapa tem o mesmo número e cor do selo nos dois fluxos (cards do Explorar)", () => {
  assert.deepEqual(["identificar", "organizar", "elaborar", "publicar"].map((id) => [getStep(id).number, getStep(id).tone]),
    [[1, "cyan"], [2, "orange"], [3, "navy"], [4, "wine"]]);
  assert.deepEqual(guideSteps("guia").map((step) => step.number), [1, 3, 4]);
});
