// base/Logger.ts

import { ReporterHooks } from './ReporterHooks';

export const Logger = {
  /**
   * Log a generic info-level message
   */
  info: (msg: string) => {
    console.log(`ℹ️  INFO: ${msg}`);
    ReporterHooks.logStep?.(msg); // Optional report integration
  },

  /**
   * Log a specific test step (e.g. "Enter Income", "Click Button")
   */
  step: (msg: string) => {
    console.log(`🧪 STEP: ${msg}`);
    ReporterHooks.logStep?.(msg);
  },

  /**
   * Log an element-level action (like click, setText, select)
   * This should be called ONLY AFTER the action succeeds
   */
  elementAction: (action: string, locatorDescription?: string) => {
    const message = `${action} on ${locatorDescription ?? 'unknown element'}`;
    console.log(message);
    ReporterHooks.logStep?.(message);
  },

  /**
   * Log an error message
   */
  error: (msg: string) => {
    console.error(`❌ ERROR: ${msg}`);
    ReporterHooks.logStep?.(`❌ ${msg}`); // Optional reporting
  }
};
