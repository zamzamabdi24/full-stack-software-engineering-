import { CommunitiesService } from './communities.service.js';
import type { Community, CreateCommunityInput, UpdateCommunityInput } from './community.type.js';
export declare class CommunitiesController {
    private readonly communitiesService;
    constructor(communitiesService: CommunitiesService);
    findAll(): Community[];
    findOne(id: string): Community;
    create(input: CreateCommunityInput): Community;
    update(id: string, input: UpdateCommunityInput): Community;
    remove(id: string): void;
}
