import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';
import { ArtistDto } from '../src/artist/dto/artist.dto';

const dto: ArtistDto = {
  name: 'Post',
  genre: 'Hip hop',
};

describe('ArtistController (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  const createdArtistIds: string[] = [];

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(new ValidationPipe());

    await app.init();

    prisma = app.get(PrismaService);
  });

  afterAll(async () => {
    try {
      if (createdArtistIds.length > 0) {
        await prisma.artist.deleteMany({
          where: { id: { in: createdArtistIds } },
        });
      }
    } finally {
      await app.close();
    }
  });

  it('POST /artist - should create artist', async () => {
    const response = await request(app.getHttpServer())
      .post('/artist')
      .send(dto)
      .expect(201);

    createdArtistIds.push(response.body.id);
    expect(response.body).toMatchObject(dto);
    expect(response.body).toHaveProperty('id');
  });

  it('GET /artist/:id - should return 404 if artist not found', async () => {
    await request(app.getHttpServer())
      .get('/artist/not-existing-id')
      .expect(404);
  });

  it('GET /artist/:id should return one artist by id', async () => {
    const created = await request(app.getHttpServer())
      .post('/artist')
      .send(dto)
      .expect(201);

    const artistId = created.body.id;
    createdArtistIds.push(artistId);

    const response = await request(app.getHttpServer())
      .get(`/artist/${artistId}`)
      .expect(200);

    expect(response.body).toMatchObject({
      id: artistId,
      name: dto.name,
      genre: dto.genre,
    });
  });
});
