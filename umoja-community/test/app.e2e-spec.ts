import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Communities API (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /api/communities returns all communities (200)', () => {
    return request(app.getHttpServer())
      .get('/api/communities')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThanOrEqual(2);
      });
  });

  it('GET /api/communities?search=nairobi filters by name (200)', () => {
    return request(app.getHttpServer())
      .get('/api/communities?search=nairobi')
      .expect(200)
      .expect((res) => {
        expect(res.body).toHaveLength(1);
        expect(res.body[0].name).toContain('Nairobi');
      });
  });

  it('GET /api/communities/:id returns a single community (200)', () => {
    return request(app.getHttpServer())
      .get('/api/communities/1')
      .expect(200)
      .expect((res) => {
        expect(res.body.id).toBe('1');
        expect(res.body).toHaveProperty('name');
        expect(res.body).toHaveProperty('description');
        expect(res.body).toHaveProperty('type');
        expect(res.body).toHaveProperty('createdAt');
      });
  });

  it('GET /api/communities/:id returns 404 when not found', () => {
    return request(app.getHttpServer())
      .get('/api/communities/non-existent-id')
      .expect(404);
  });

  it('POST /api/communities creates and returns a new community (201)', () => {
    return request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Kenya Open Source',
        description: 'Collaborating on OSS projects',
        type: 'PUBLIC',
      })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body.name).toBe('Kenya Open Source');
        expect(res.body.description).toBe('Collaborating on OSS projects');
        expect(res.body.type).toBe('PUBLIC');
        expect(res.body).toHaveProperty('createdAt');
      });
  });
});
