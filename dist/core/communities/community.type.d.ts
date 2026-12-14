export interface Community {
    id: string;
    name: string;
    description: string;
    createdAt: Date;
}
export type CreateCommunityInput = Pick<Community, 'name' | 'description'>;
export type UpdateCommunityInput = Partial<CreateCommunityInput>;
