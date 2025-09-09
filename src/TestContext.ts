// base-fw-full/src/TestContext.ts

export class TestContext {
  static testId: string = '';
  static scenarioName: string = '';
  static testUser: string = '';
  static currentPageName: string = '';
  static tags: string[] = [];

  static init(context: {
    testId?: string;
    scenarioName?: string;
    testUser?: string;
    currentPageName?: string;
    tags?: string[];
  }) {
    TestContext.testId = context.testId ?? '';
    TestContext.scenarioName = context.scenarioName ?? '';
    TestContext.testUser = context.testUser ?? '';
    TestContext.currentPageName = context.currentPageName ?? '';
    TestContext.tags = context.tags ?? [];
  }
}
