var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
let CommunitiesService = class CommunitiesService {
    communities = [];
    findAll() {
        return this.communities;
    }
    findOne(id) {
        const community = this.communities.find((item) => item.id === id);
        if (!community) {
            throw new NotFoundException(`Community with id "${id}" not found`);
        }
        return community;
    }
    create(input) {
        const community = {
            id: randomUUID(),
            createdAt: new Date(),
            ...input,
        };
        this.communities.push(community);
        return community;
    }
    update(id, input) {
        const community = this.findOne(id);
        Object.assign(community, input);
        return community;
    }
    remove(id) {
        const index = this.communities.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new NotFoundException(`Community with id "${id}" not found`);
        }
        this.communities.splice(index, 1);
    }
};
CommunitiesService = __decorate([
    Injectable()
], CommunitiesService);
export { CommunitiesService };
//# sourceMappingURL=communities.service.js.map