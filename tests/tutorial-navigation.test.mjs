import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { test } from "node:test";
import { tutorialParaibaDigitalContent as content } from "../src/content/tutorial/paraiba-digital.ts";

const page = readFileSync(new URL("../src/pages/TutorialParaibaDigitalPage.tsx", import.meta.url), "utf8");
const reader = page.match(/function readStep\(\) \{[\s\S]*?\n\}/)[0];
function readStep(search) {
  return runInNewContext(`${reader}\nreadStep()`, { URLSearchParams, window: { location: { search } } });
}

test("six matching navigation entries with contracted progress percentages", () => {
  assert.equal(content.progress.totalSteps, 6);
  assert.deepEqual(content.steps.map(step => step.id), ["prepare-data", "access-platform", "locate-registration", "fill-information", "review-data", "publish-service"]);
  assert.deepEqual(content.progress.navigation.map(item => item.id), content.steps.map(step => step.id));
  assert.deepEqual(content.progress.navigation.map(item => item.label), content.steps.map(step => step.title));
  assert.equal(content.steps.at(-1).title, "Siga o fluxo oficial");
  assert.deepEqual(content.steps.map(step => step.number), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(content.steps.map(step => step.percentage), [17, 33, 50, 67, 83, 100]);
  assert(content.description.includes("seis etapas"));
});

test("direct query access accepts only one step value from 1 through 6", () => {
  for (let number = 1; number <= 6; number++) assert.equal(readStep(`?etapa=${number}`), number);
  for (const search of ["", "?etapa=0", "?etapa=7", "?etapa=05", "?etapa=abc", "?etapa=2&etapa=3"]) assert.equal(readStep(search), 1);
});

test("next and previous actions traverse six steps and finish returns home", () => {
  let number = readStep("?etapa=1");
  const visited = [number];
  while (content.steps[number - 1].actions.some(action => action.kind === "next")) {
    number++;
    assert(number <= content.steps.length);
    visited.push(number);
  }
  assert.deepEqual(visited, [1, 2, 3, 4, 5, 6]);
  assert.equal(content.steps[3].id, "fill-information");
  assert.equal(content.steps[number - 1].percentage, 100);
  assert(content.steps[number - 1].actions.some(action => action.kind === "finish"));
  while (number > 1) number--;
  assert.equal(number, 1);
  assert.equal(content.steps[5 - 1].id, "review-data");
  assert(page.includes('navigate(number + (action.kind === "previous" ? -1 : 1))'));
  assert(page.includes('action.kind === "finish" ? window.location.assign("/")'));
  assert(page.includes("const icons = [ListChecks, MonitorCog, ScanSearch, FilePlusCorner, ClipboardCheck, Rocket]"));
});

const returnReader = page.match(/function readReturnHref\(\) \{[\s\S]*?\n\}/)[0];
function readReturnHref(search) {
  return runInNewContext(`${returnReader}\nreadReturnHref()`, { URLSearchParams, window: { location: { search } } });
}

test("entry links declare their origin and return to existing routes", () => {
  const explore = readFileSync(new URL("../src/content/pages/explorar-por-etapas.ts", import.meta.url), "utf8");
  const form = readFileSync(new URL("../src/pages/FormularioCartaPage.tsx", import.meta.url), "utf8");
  assert(explore.includes('href: "/tutorial-paraiba-digital?etapa=1&origem=etapas"'));
  const formContent = readFileSync(new URL("../src/content/pages/formulario-carta.ts", import.meta.url), "utf8");
  assert(formContent.includes('href: "/tutorial-paraiba-digital?etapa=1"'));
  assert(form.includes("withFluxo(charterFormPageContent.completion.action.href)"));
  assert.equal(readReturnHref("?etapa=1&origem=etapas"), "/explorar-por-etapas");
  assert.equal(readReturnHref("?etapa=1&origem=guia"), "/formulario-carta?origem=guia");
  assert(page.includes('href={returnHref} variant="secondary"'));
});

test("step navigation preserves origin and return destination after reload", () => {
  const navigate = page.match(/  function navigate\(next: number\) \{[\s\S]*?\n  \}/)[0].replace("next: number", "next");
  for (const origin of ["etapas", "guia"]) {
    let href = `https://example.test/tutorial-paraiba-digital?etapa=1&origem=${origin}`;
    let number = 1;
    const context = {
      URL, number, explicitChange: { current: false },
      window: {
        location: { href },
        history: { pushState: (_state, _title, url) => { href = String(url); context.window.location.href = href; } },
      },
      setFinished: () => {},
      setNumber: value => { number = value; context.number = value; },
    };
    for (const next of [2, 3, 4, 5, 6, 5, 4, 3, 2, 1]) {
      runInNewContext(`${navigate}\nnavigate(${next})`, context);
      const search = new URL(href).search;
      assert.equal(new URLSearchParams(search).get("origem"), origin);
      assert.equal(readStep(search), next);
      assert.equal(number, next);
      assert.equal(readReturnHref(search), origin === "guia" ? "/formulario-carta?origem=guia" : "/explorar-por-etapas");
    }
  }
});

test("direct access and unknown origins safely return to explore", () => {
  for (const search of ["", "?etapa=3", "?etapa=2&origem=", "?etapa=6&origem=unknown"]) {
    assert.equal(readReturnHref(search), "/explorar-por-etapas");
  }
});
