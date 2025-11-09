// testConfig.ts
import config from "./config";

console.log("🧩 ตรวจสอบค่าจาก .env:");
console.log("-----------------------------");
console.log("HOST:", config.DB_HOST);
console.log("USER:", config.DB_USER);
console.log("DATABASE:", config.DB_NAME);
console.log("PORT:", config.DB_PORT);
console.log("SECRET_KEY:", config.SECRET_KEY);
