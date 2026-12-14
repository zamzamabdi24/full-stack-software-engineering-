# Design

## User Stories

- As a visitor, I can view all communities so that I can discover one to join.
- As a visitor, I can search communities by name so that I can find a specific community quickly.
- As a visitor, I can view a community's details so that I can decide whether to join.
- As an authenticated user, I can create a community so that others can join it.
- As a community owner, I can edit my community's details so that the information stays accurate.
- As a community moderator, I can remove inappropriate posts so that the community stays safe.
- As a community member, I can leave a community so that I am no longer associated with it.
- As an administrator, I can remove any community so that policy violations can be handled.

## Roles

Global roles:

- Admin: manages the entire platform and can remove any community.
- User: an authenticated person who can create and join communities.

Community roles:

- Owner: created the community and can edit or delete it.
- Moderator: manages members and removes inappropriate content.
- Member: participates in the community and can leave at any time.

## Entities

### User

- id: string
- email: string
- displayName: string
- passwordHash: string
- globalRole: "admin" | "user"
- createdAt: Date

### Community

- id: string
- name: string
- description: string
- type: "public" | "private"
- ownerId: string
- createdAt: Date

### Membership

- id: string
- userId: string
- communityId: string
- role: "owner" | "moderator" | "member"
- joinedAt: Date

### Post

- id: string
- communityId: string
- authorId: string
- title: string
- body: string
- createdAt: Date
- updatedAt: Date

### Comment

- id: string
- postId: string
- authorId: string
- body: string
- createdAt: Date

## API

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | /api/communities | List all communities, with optional `?search=` name filter | Public |
| GET | /api/communities/:id | Get one community, returns 404 if missing | Public |
| POST | /api/communities | Create a new community | Authenticated |