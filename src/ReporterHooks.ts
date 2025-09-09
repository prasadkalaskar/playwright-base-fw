// src/ReporterHooks.ts

export const ReporterHooks = {
  logStep: (msg: string) => {
    // Optional: hook into Allure here
    // allure.step(msg, async () => {});
  },

  attachScreenshot: (label: string, path: string) => {
    // Optional: hook into Allure here
    // const buffer = fs.readFileSync(path);
    // allure.attachment(label, buffer, 'image/png');
  }
};
