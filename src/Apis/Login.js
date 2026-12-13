import axios from "axios";
import { API_BASE_URL, DEMO_MODE, DEMO_ACCOUNTS } from "../config";

export const loginUser = async ({ email, password }) => {
    if (DEMO_MODE) {
        const account = DEMO_ACCOUNTS.find(
            (a) =>
                a.email.toLowerCase() === email.trim().toLowerCase() &&
                a.password === password
        );
        if (!account) {
            throw {
                message:
                    "Demo mode: sign in with one of the demo accounts listed under the form.",
            };
        }
        const token = `demo-token-${account.role.toLowerCase()}`;
        localStorage.setItem("token", token);
        localStorage.setItem("role", account.role);
        return { token, role: account.role };
    }

    try {
        const response = await axios.post(`${API_BASE_URL}/users/login`, { email, password });

        if (response.data?.data?.token && response.data?.data?.role) {
            const { token, role } = response.data.data;
            localStorage.setItem("token", token);
            localStorage.setItem("role", role);
            return { token, role };
        } else {
            throw new Error("Invalid response from server");
        }
    } catch (error) {
        console.error("Login API Error:", error.response?.data || error.message);
        throw error.response?.data || { message: "Login failed" };
    }
};
