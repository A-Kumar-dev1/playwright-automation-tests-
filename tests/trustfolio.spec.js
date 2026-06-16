import {test, expect} from '@playwright/test';

test.describe('Log In Page Test', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('https://trustfolio-m26l.vercel.app/login');
        await expect(page.getByText('TrustFolio')).toBeVisible();
    });
    test ('Sign in', async ({page}) =>{
        await expect(page.getByRole('heading', {name: 'Sign In'})).toBeVisible();
        await page.getByLabel('Email').fill('hclayushkum@gmail.com');
        await page.getByLabel('Password').fill('@SOny9934395689');
        await page.getByRole('button', {name: 'Sign In'}).click();
        await expect(page).toHaveURL('https://trustfolio-m26l.vercel.app/dashboard');
    });
    test('Forget password link',async ({page}) => {
        await expect(page.getByText('Forgot Password?')).toBeVisible();
        await page.getByRole('link', {name: 'Forgot Password?'}).click();
        await expect(page).toHaveURL('https://trustfolio-m26l.vercel.app/forgot-password');
    });
    test('Register link', async ({page}) =>{
        await expect(page.getByText("Don't have an account? Register")).toBeVisible();
        await page.getByRole('link', {name: 'Register'}).click();
        await expect(page).toHaveURL('https://trustfolio-m26l.vercel.app/register');
    });
    test('wrong password',async ({page}) => {
        await page.screenshot({path: 'screenshots/login-page.png'});
        await expect(page.getByRole('heading', {name: 'Sign In'})).toBeVisible();
        await page.getByLabel('Email').fill('abscd@gmail.com');
        await page.getByLabel('Password').fill('@123456');
        await page.getByRole('button', {name: 'Sign In'}).click();
        await expect(page.getByText('Invalid email or password')).toBeVisible();
        await page.screenshot({path: 'screenshots/error-password.png'});
    });
});

test.describe('Register page test', () => {
    test.beforeEach(async({page}) => {
        await page.goto('https://trustfolio-m26l.vercel.app/register');
        await expect(page.getByText('Create Account')).toBeVisible();
    });

    test('Register new user', async({page}) => {
        await page.getByLabel('Full Name').fill('Ayush Kumar');
        await page.getByLabel('Email').fill('kumarayush9149@gmail.com');
        await page.getByLabel('Phone (optional)').fill('8765678974');
        await page.getByLabel('Password').fill('@admIN123');
        await page.getByLabel('Confirm Password').fill('@admIN123');
        await page.getByRole('button', {name: 'Create Account'}).click();
        await expect(page).toHaveURL('https://trustfolio-m26l.vercel.app/dashboard');
    });

    test('Duplicate user', async({page}) => {
        await page.screenshot({path: 'screenshots/register.png'});
        await page.getByLabel('Full Name').fill('Ayush Kumar');
        await page.getByLabel('Email').fill('hclayushkum@gmail.com');
        await page.getByLabel('Phone (optional)').fill('8765678974');
        await page.getByLabel('Password').fill('@admIN123');
        await page.getByLabel('Confirm Password').fill('@admIN123');
        await page.getByRole('button', {name: 'Create Account'}).click();
        await expect(page.getByText('Email already registered')).toBeVisible();
        await page.screenshot({path: 'screenshots/fail-register.png'});
    });
    test('not met min password', async({page}) => {
        await page.screenshot({path: 'screenshots/register2.png'});
        await page.getByLabel('Full Name').fill('Ayush Kumar');
        await page.getByLabel('Email').fill('hclayushkum123@gmail.com');
        await page.getByLabel('Phone (optional)').fill('8765678974');
        await page.getByLabel('Password').fill('123');
        await page.getByLabel('Confirm Password').fill('123');
        await page.getByRole('button', {name: 'Create Account'}).click();
        await expect(page.getByText('Password must be at least 6 characters')).toBeVisible();
        await page.screenshot({path: 'screenshots/passworderror1.png'});
    });
});

test.describe ('Forgot Password page test', () => {
    test.beforeEach(async({page}) => {
        await page.goto('https://trustfolio-m26l.vercel.app/forgot-password');
        await expect(page.getByText('Forgot Password?')).toBeVisible();
    });
    test('Forget password', async ({page}) => {
        await page.getByLabel('Email').fill('hclayushkum@gmail.com');
        await page.getByRole('button', {name: 'Request OTP'}).click();
        await expect(page.getByText('Enter OTP & New Password')).toBeVisible();
    });
    test('If account do not exist', async({page}) => {
        await page.getByLabel('Email').fill('hclayu@gmail.com');
        await page.getByRole('button', {name: 'Request OTP'}).click();
        await expect(page.getByText('No account found with this email')).toBeVisible();
    });
});
