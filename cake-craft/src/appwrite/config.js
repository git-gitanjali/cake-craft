import conf from "../conf/conf.js";
import { Client, ID, Databases } from "appwrite";

export class Service {
    client = new Client();
    databases;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
    }

    // Checkout form se naya cake order save karne ke liye
    async createOrder({
        customerName,
        phone,
        deliveryType,
        address = "",
        deliverySlot,
        orderItems,
        totalAmount,
    }) {
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteOrdersCollectionId, // Ye aapke orders table ki ID hai
                ID.unique(),
                {
                    customerName,
                    phone,
                    deliveryType,
                    address,
                    deliverySlot,
                    orderItems,
                    totalAmount,
                }
            );
        } catch (error) {
            console.log("Appwrite service :: createOrder :: error", error);
            throw error;
        }
    }
}

const service = new Service();
export default service;
