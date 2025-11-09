// handles/Crypto.ts
export async function encrypt(text: string) {
  const res = await fetch("http://localhost:5000/encrypt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error("Encryption failed");
  const data = await res.json();
  return data.encrypted;
}

export async function decrypt(encryptedText: string) {
  const res = await fetch("http://localhost:5000/decrypt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ encrypted: encryptedText }),
  });
  if (!res.ok) throw new Error("Decryption failed");
  const data = await res.json();
  return data.decrypted;
}
