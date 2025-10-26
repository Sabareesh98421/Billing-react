import { type fetcherArgs } from '../../components/utils/customTypes';
// utils.tsx
export function getLocalStorage(key: string) {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const defaultHeaders: any = {
    "Content-Type": "application/json",
};

export function setAuthHeader(token: string) {
    if (token) {
        defaultHeaders["Authorization"] = `Bearer ${token}`;
    } else {
        delete defaultHeaders["Authorization"];
    }
}
export function fetcher<T>({ body = null, methodParam = "GET", api }: fetcherArgs<T>) {

    const token = getLocalStorage("Authorization");
    const urlBuilder = {
        host: "localhost",
        port: 8080,
    };

    const customHeaders = {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }), // dynamically add token
    };
    // Only include body for POST
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fetchOptions: any = {
        method: methodParam,
        headers: customHeaders,
    };
    if (methodParam !== "GET" && body !== null) {
        fetchOptions.body = JSON.stringify(body);
    }

    return fetch(`http://${urlBuilder.host}:${urlBuilder.port}/api/${api}`, fetchOptions);
}