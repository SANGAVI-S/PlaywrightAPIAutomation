
import { test, expect } from '@playwright/test';

test('PUT API request', async ({ request }) => {

    const response = await request.put(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                userId: 1,
                id: 1,
                title: 'Updated title',
                body: 'Updated body'
            }
        }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.title).toBe('Updated title');
    expect(responseBody.body).toBe('Updated body');

});
