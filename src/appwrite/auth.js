import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client()

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client)
    }

    async createAccount(email, password, name) {
        try {
            const useraccount = await this.account.create(ID.unique(), email, password, name);
            if (useraccount) {
                // call another method
                return await this.login(email, password);
            } else {
                return useraccount;
            }
        } catch (error) {
            throw error;
        }
    }
    async login(email, password) {
        try {
            return await this.account.createEmailSession(email, password);
        } catch (error) {
            throw error;
        }
    }

    async getcurrentuser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite serive :: getcurrentuser :: error", error);
        }

        return null;            
    }

    async logout() {

        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite serive :: logout :: error", error);
        }
    }
}

// these two lines are now outside the class
const authService = new AuthService()
export default authService