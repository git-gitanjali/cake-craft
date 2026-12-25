
import conf from '../conf/conf.js';
import { Client, Account, ID } from 'appwrite';

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);

        this.account = new Account(this.client);
    }

    async createAccount({ email, password, name }) {
        try {
            await this.account.create({
                userId: ID.unique(),
                email,
                password,
                name,
            });

            // Automatically log in after successful registration.
            return await this.login({ email, password });
        } catch (error) {
            console.error('Appwrite createAccount error:', error);
            throw error;
        }
    }

    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession({
                email,
                password,
            });
        } catch (error) {
            console.error('Appwrite login error:', error);
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            if (error.code === 401 || error.code === 403) {
                // A guest has no active account session.
                return null;
            }

            console.error('Appwrite getCurrentUser error:', error);
            return null;
        }
    }

    async logout() {
        try {
            return await this.account.deleteSession('current');
        } catch (error) {
            console.error('Appwrite logout error:', error);
            throw error;
        }
    }
}

const authService = new AuthService();
export default authService;