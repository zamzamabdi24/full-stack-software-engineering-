import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CommunitiesService } from './communities.service.js';
import type {
  Community,
  CreateCommunityInput,
  UpdateCommunityInput,
} from './community.type.js';

@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Get()
  findAll(): Community[] {
    return this.communitiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Community {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(@Body() input: CreateCommunityInput): Community {
    return this.communitiesService.create(input);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() input: UpdateCommunityInput,
  ): Community {
    return this.communitiesService.update(id, input);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): void {
    this.communitiesService.remove(id);
  }
}
