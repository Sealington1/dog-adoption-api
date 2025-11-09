// Basic smoke tests for auth
import request from 'supertest';
import { expect } from 'chai';
import app from '../app.js';
import mongoose from 'mongoose';

describe('Auth flow', function() {
  it('health check', async function() {
    const res = await request(app).get('/api/health');
    expect(res.status).to.equal(200);
    expect(res.body.status).to.equal('ok');
  });

  it('register requires payload', async function() {
    const res = await request(app).post('/api/auth/register').send({});
    expect(res.status).to.equal(400);
  });
});
