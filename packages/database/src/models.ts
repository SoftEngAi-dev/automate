export class Workflow {
  id: string;
  name: string;
  definition: Record<string, unknown>; // JSON
  createdAt: Date;
  updatedAt: Date;
}
