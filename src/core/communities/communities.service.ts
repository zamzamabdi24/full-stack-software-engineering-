import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type {
  Community,
  CreateCommunityInput,
  UpdateCommunityInput,
} from './community.type.js';

@Injectable()
export class CommunitiesService {
  private readonly communities: Community[] = [];

  findAll(): Community[] {
    return this.communities;
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" not found`);
    }
    return community;
  }

  create(input: CreateCommunityInput): Community {
    const community: Community = {
      id: randomUUID(),
      createdAt: new Date(),
      ...input,
    };
    this.communities.push(community);
    return community;
  }

  update(id: string, input: UpdateCommunityInput): Community {
    const community = this.findOne(id);
    Object.assign(community, input);
    return community;
  }

  remove(id: string): void {
    const index = this.communities.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Community with id "${id}" not found`);
    }
    this.communities.splice(index, 1);
  }
}
