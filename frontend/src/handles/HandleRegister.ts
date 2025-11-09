// handleRegister.ts
import { encrypt, decrypt } from "./Crypto";

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    confirm_password: string;
}

export interface RegisterResponse {
    success: "success" | "failed" | "error";
    message: string;
}

export const handleRegister = async (data: RegisterData): Promise<RegisterResponse> => {

    try {
        // ✅ ตรวจสอบความถูกต้องก่อนส่ง
        if (!data.name || !data.email || !data.password || !data.confirm_password) {
            return { success: "failed", message: "incomplete information" };
        }

        if (data.password !== data.confirm_password) {
            return { success: "failed", message: "passwords don't match" };
        }

        let password = data.password
        try {
            password = await encrypt(password);
        } catch (e: any) {
            return { success: "error", message: e.message || "Encryption failed" };
        }
        console.log("encrypt:", password);

        const decrypted = await decrypt(password);
        console.log("Decrypted password:", decrypted);

        // Email already is use
        const response = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name: data.name.trim(),
                email: data.email.trim(),
                password: password,
            }),
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
            return { success: "failed", message: "error.network" };
        } else {
            if (result.message === "register success") {
                return { success: "success", message: result.message };
            } else {
                return { success: "failed", message: result.message };
            }
        }

    } catch (error) {
        console.error("❌ Error:", error);
        return { success: "error", message: "error.network" };
    }
};
