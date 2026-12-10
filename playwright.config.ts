import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3186";
export default defineConfig({
  workers:2,
  timeout:90_000,
  reporter:"list",
  projects:[
    {name:"unit",testDir:"tests/unit"},
    {name:"chromium",testDir:"tests/e2e",use:{
      baseURL, reducedMotion:"reduce", screenshot:"only-on-failure",
      launchOptions:{executablePath:process.env.SHOWCASE_BROWSER},
    }},
  ],
  webServer:process.argv.includes("--project=unit") ? undefined : {
    command:"node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3186",
    url:baseURL, reuseExistingServer:false, timeout:60_000,
  },
});
