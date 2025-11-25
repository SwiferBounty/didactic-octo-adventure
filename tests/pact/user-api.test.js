const { PactV3, MatchersV3 } = require('@pact-foundation/pact');
const axios = require('axios');

const provider = new PactV3({
  consumer: 'Frontend',
  provider: 'UserAPI',
  dir: 'tests/pact/pacts',
  logLevel: 'info'
});

describe('User API contract', () => {
  it('gets current user', async () => {
    provider.addInteraction({
      state: 'a user exists',
      uponReceiving: 'a request for the current user',
      withRequest: {
        method: 'GET',
        path: '/api/me',
        headers: { Authorization: 'Bearer valid-token' }
      },
      willRespondWith: {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
        body: {
          id: MatchersV3.integer(),
          email: MatchersV3.like('john@example.com'),
          name: MatchersV3.like('John Doe')
        }
      }
    });

    await provider.executeTest(async (mockServer) => {
      const response = await axios.get(`${mockServer.url}/api/me`, {
        headers: { Authorization: 'Bearer valid-token' }
      });
      expect(response.status).toBe(200);
      expect(response.data.email).toContain('@');
    });
  });
});
