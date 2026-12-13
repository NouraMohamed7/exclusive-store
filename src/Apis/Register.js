import { API_BASE_URL, DEMO_MODE } from "../config";

export default async function CreateNewUser(data) {
    if (DEMO_MODE) return { demo: true };

    try {
        const req = await fetch(`${API_BASE_URL}/users/register`, {
            method: 'POST',
            body: JSON.stringify(data),
            headers: { "Content-Type": "application/json" }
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
