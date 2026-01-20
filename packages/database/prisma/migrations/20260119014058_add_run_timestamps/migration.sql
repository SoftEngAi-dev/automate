-- AlterTable
ALTER TABLE "WorkflowRun" ADD COLUMN     "completedAt" TIMESTAMP(3),
ADD COLUMN     "startedAt" TIMESTAMP(3);
