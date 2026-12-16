import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const source = await readFile(new URL("../src/analytics/dueOrDiePixel.js", import.meta.url), "utf8");

function loadPixel(existingFbq) {
  const scripts = [];
  const context = vm.createContext({
    window: existingFbq ? { fbq: existingFbq } : {},
    document: {
      createElement: (tagName) => ({ tagName }),
      head: { appendChild: (script) => scripts.push(script) },
    },
  });
  vm.runInContext(source.replaceAll("export ", ""), context);
  return { context, scripts, track: () => vm.runInContext("trackDueOrDiePageView()", context) };
}

test("pixel stays idle until a visit, queues init before PageView, and loads once across revisits", () => {
  const { context, scripts, track } = loadPixel();
  assert.equal(context.window.fbq, undefined);
  assert.equal(scripts.length, 0);
  track();
  track();
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, "https://connect.facebook.net/en_US/fbevents.js");
  assert.equal(scripts[0].async, true);
  assert.equal(context.window.fbq, context.window._fbq);
  assert.deepEqual(Array.from(context.window.fbq.queue, (args) => Array.from(args)), [
    ["init", "2950766205294010"], ["track", "PageView"], ["track", "PageView"],
  ]);
  const delivered = [];
  context.window.fbq.callMethod = (...args) => delivered.push(args);
  track();
  assert.deepEqual(delivered, [["track", "PageView"]]);
});

test("an existing Meta Pixel loader is reused without inserting another script", () => {
  const calls = [];
  const fbq = (...args) => calls.push(args);
  const { context, scripts, track } = loadPixel(fbq);
  track();
  assert.equal(context.window.fbq, fbq);
  assert.equal(scripts.length, 0);
  assert.deepEqual(calls, [["init", "2950766205294010"], ["track", "PageView"]]);
});
