import { jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { v4 as uuidv4 } from 'uuid';

import { ArtistController } from './artist.controller';
import { ArtistService } from './artist.service';
import { ArtistDto } from './dto/artist.dto';

const artistId = uuidv4();

const artist = {
  id: artistId,
  name: 'The viking',
  genre: 'Pop',
};

const dto: ArtistDto = {
  name: artist.name,
  genre: artist.genre,
};

describe('Artist Controller', () => {
  let controller: ArtistController;
  let service: ArtistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ArtistController],
      providers: [
        {
          provide: ArtistService,
          useValue: {
            findAll: jest
              .fn<() => Promise<unknown>>()
              .mockResolvedValue([artist]),
            findById: jest
              .fn<() => Promise<unknown>>()
              .mockResolvedValue(artist),
            create: jest.fn<() => Promise<unknown>>().mockResolvedValue(artist),
          },
        },
      ],
    }).compile();

    controller = module.get<ArtistController>(ArtistController);
    service = module.get<ArtistService>(ArtistService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return an array of artists', async () => {
    const result = await controller.findAll();

    expect(result).toEqual([artist]);
  });

  it('should return a single artist by id', async () => {
    const result = await controller.findById(artistId);

    expect(result).toEqual(artist);
  });

  it('should throw an exception if artist not found', async () => {
    jest
      .spyOn(service, 'findById')
      .mockRejectedValueOnce(new NotFoundException('Artists not found'));

    await expect(controller.findById('123456')).rejects.toThrow(
      new NotFoundException('Artists not found'),
    );
  });

  it('should create a new artist', async () => {
    const result = await controller.create(dto);
    expect(result).toEqual(artist);
  });
});
