export interface IWorkflow {
  id: string;
  name: string;
  definition: any;
}

export interface INode {
  id: string;
  type: string;
  data: any;
}
