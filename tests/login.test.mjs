import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { runBrowserFixture } from "../scripts/browser-fixture.mjs";

const browser = process.env.LOGIN_TEST_BROWSER;

for (const [name, path] of [
  ["source default export", "../src/components/login/index.ts"],
  ["on-demand package entry", "../lib/entries/login.js"],
]) {
  test(
    `Login native controls, events, and lifecycle in Chromium (${name})`,
    {
      skip:
        !browser && "Set LOGIN_TEST_BROWSER to a Chromium executable after running pnpm lib:build",
    },
    async (t) => {
      const source = name === "source default export";
      const entry = fileURLToPath(new URL(path, import.meta.url));
      if (!source) {
        await access(entry).catch((error) => {
          if (error.code !== "ENOENT") throw error;
          assert.fail("Missing lib/entries/login.js; run pnpm lib:build before the Chromium tests");
        });
      }
      const { build } = await import("vite");
      const output = await build({
        configFile: false,
        logLevel: "error",
        define: { __LOGIN_SOURCE__: JSON.stringify(source) },
        ...(source && {
          resolve: {
            alias: {
              "litos-ui/login": entry,
              "litos-ui": fileURLToPath(new URL("../src/components/index.ts", import.meta.url)),
            },
          },
        }),
        build: {
          write: false,
          minify: false,
          target: "es2022",
          lib: {
            entry: fileURLToPath(new URL("./login.browser.mjs", import.meta.url)),
            formats: ["es"],
          },
        },
      });
      const code = (Array.isArray(output) ? output[0] : output).output.find(
        (chunk) => chunk.type === "chunk" && chunk.isEntry,
      )?.code;
      assert.ok(code, "Missing Login browser fixture bundle");

      const result = await runBrowserFixture(code, browser, {
        browserArgs: ["--disable-breakpad", "--disable-crash-reporter"],
        async run({ call, origin }) {
          const evaluate = async (expression) => {
            const response = await call("Runtime.evaluate", {
              expression,
              returnByValue: true,
              awaitPromise: true,
            });
            assert.equal(
              response.exceptionDetails,
              undefined,
              response.exceptionDetails?.exception?.description ??
                JSON.stringify(response.exceptionDetails),
            );
            return response.result.value;
          };
          const invoke = (method) => evaluate(`window.loginFixture.${method}()`);
          const press = async (key, code, keyCode, text) => {
            const params = { key, code, windowsVirtualKeyCode: keyCode };
            await call("Input.dispatchKeyEvent", { type: "keyDown", ...params, text });
            await call("Input.dispatchKeyEvent", { type: "keyUp", ...params });
          };

          await call("Page.bringToFront");
          await call("Emulation.setFocusEmulationEnabled", { enabled: true });
          await call("Page.navigate", { url: origin });
          for (
            let attempt = 0;
            attempt < 100 && !(await evaluate("!!window.loginFixture"));
            attempt++
          ) {
            await delay(50);
          }
          assert.equal(await evaluate("!!window.loginFixture"), true, "Login fixture did not load");
          await invoke("setup");
          const { username, password } = await evaluate("window.loginFixture.credentials");
          await invoke("focusUsername");
          await call("Input.insertText", { text: username });
          await press("Enter", "Enter", 13, "\r");
          await invoke("verifyMissingPassword");
          await invoke("focusPassword");
          await call("Input.insertText", { text: password });
          await invoke("focusToggle");
          await press(" ", "Space", 32, " ");
          await invoke("verifyKeyboardToggle");
          await invoke("focusPassword");
          await press("Enter", "Enter", 13, "\r");

          for (const method of [
            "verifyKeyboardSubmit",
            "verifyErrorsAndReset",
            "verifyErrorDuration",
            "verifyDisabled",
            "verifyReconnect",
            "verifyFrameUpdates",
            "verifyAttributeUpdates",
            "verifyImageLayout",
            "verifyLogoSource",
            "verifyFieldFocus",
            "verifyAgreements",
            "verifyAgreementUrls",
            "verifyLoginModes",
            "verifyDialCodes",
            "verifySendCodeCountdown",
            "verifyPasswordLength",
            "verifyExternalLoading",
            "verifyDemoRequestOnFormSwitch",
            "verifyHistorySync",
          ]) {
            await invoke(method);
          }
          return { checks: await evaluate("window.loginFixture.checks") };
        },
      });
      assert.deepEqual(result.consoleErrors, [], "browser console errors");
      t.diagnostic(`${result.checks.length} checks in ${result.version.product}`);
    },
  );
}