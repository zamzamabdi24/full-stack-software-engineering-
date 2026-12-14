import type { Community, CreateCommunityInput, UpdateCommunityInput } from './community.type.js';
export declare class CommunitiesService {
    private readonly communities;
    findAll(): Community[];
    findOne(id: string): Community;
    create(input: CreateCommunityInput): Community;
    update(id: string, input: UpdateCommunityInput): Community;
    remove(id: string): void;
}
