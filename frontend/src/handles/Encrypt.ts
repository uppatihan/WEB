
// handles/Encrypt.ts
export const encrypt = async (password: string): Promise<string> => {
    // ใช้ SubtleCrypto ของ browser
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const encrypt = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
    return encrypt;
};
