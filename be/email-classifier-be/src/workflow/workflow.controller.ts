import { Controller, Post, Body } from '@nestjs/common';
import { WorkflowGateway } from './workflow.gateway';

@Controller('workflow')
export class WorkflowController {
    constructor(private gateway: WorkflowGateway) { }

    @Post('event')
    handleEvent(@Body() body: any) {
        this.gateway.emitWorkflowEvent(body);
        return { ok: true };
    }
}