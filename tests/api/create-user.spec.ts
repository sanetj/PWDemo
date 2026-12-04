import { test, expect } from '@playwright/test';

test('Create a new user using API', async ({ request }) => {
  const newUser = {
    firstName: 'Sanket',
    lastName: 'Jadhavar',
    age: 32,
    gender: 'male',
    email: 'sanket@example.com',
    phone: '00110011',
    username: 'sanket',
    password: '123321123',
    birthDate: '2221922',
    bloodGroup: 'a+',
  };

  const response = await test.step('Send POST request to create user', async () => {
    return request.post('https://dummyjson.com/users/add', {
      data: newUser,
    });
  });

  await test.step('Validate created user response status and payload', async () => {
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    expect(responseBody.firstName).toBe(newUser.firstName);
    expect(responseBody.lastName).toBe(newUser.lastName);
    expect(responseBody.age).toBe(newUser.age);
  });
});
