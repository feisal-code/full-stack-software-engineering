import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.interface';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [
    {
      id: '1',
      name: 'Nairobi Tech Builders',
      description: 'A community for software developers and builders in Nairobi.',
      type: 'INTEREST',
      createdAt: new Date(),
    },
    {
      id: '2',
      name: 'Umoja Estate Neighbors',
      description: 'Local updates, security alerts, and events for Umoja residents.',
      type: 'NEIGHBORHOOD',
      createdAt: new Date(),
    },
  ];

  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }

    const term = search.toLowerCase();
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(term),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);
    if (!community) {
      throw new NotFoundException(`Community with ID "${id}" not found`);
    }
    return community;
  }

  create(payload: {
    name: string;
    description: string;
    type: string;
  }): Community {
    const newCommunity: Community = {
      id: randomUUID(),
      name: payload.name,
      description: payload.description,
      type: payload.type,
      createdAt: new Date(),
    };

    this.communities.push(newCommunity);
    return newCommunity;
  }
}
