import { API_BASE_URL, DEMO_MODE } from "../config";

export default async function CreateContact(data, token) {
    if (DEMO_MODE) return { demo: true };

    try {
        const req = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });

        if (!req.ok) {
            throw new Error(`Error: ${req.status}`);
        }

        return await req.json();
    } catch (error) {
        console.error("Request failed:", error.message);
        return null;
    }
}
