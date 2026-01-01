import { createClient } from "redis";
import dotenv from "dotenv";

dotenv.config();

export const redisConnect = async () => {
    try {

        const redisClient = createClient({
            url: process.env.REDIS_URL || "redis://localhost:6379"
        });
        
        redisClient.on("error", (err) => {
            console.log("Redis Client Error", err);
        });

        await redisClient.connect();
        
        return redisClient;
    } catch (error) {
        console.error("Não foi possível conectar ao Redis:", error.message);
        process.exit(1);
    }
}