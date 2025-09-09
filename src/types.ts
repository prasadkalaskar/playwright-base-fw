// base-fw/types.ts

export type LocatorType =
  | 'role'
  | 'text'
  | 'testId'
  | 'xpath'
  | 'label'
  | 'css'
  | 'id'
  | 'placeholder'   
  | 'alt'           
  | 'title';       



export interface LocatorDefinition {
  type: LocatorType;
  value: string;
  roleOptions?: { name?: string };
  description?: string;
  timeout?: number;
  waitFor?: 'visible' | 'attached' | 'detached' | 'hidden';
  nth?: number;  // ✅ Add this line
};

