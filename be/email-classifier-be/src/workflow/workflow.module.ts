import { Module } from '@nestjs/common';
import { WorkflowController } from './workflow.controller';
import { WorkflowGateway } from './workflow.gateway';

@Module({
  controllers: [WorkflowController],
  providers: [WorkflowGateway],
})
export class WorkflowModule { }