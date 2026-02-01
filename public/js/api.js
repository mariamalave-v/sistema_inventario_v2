/**
 * Handles API requests and responses
 */
const API_BASE = '/api';

async function request(endpoint, method, data = null) {
    try {
        const options = {
            method,
            headers: { 'Content-Type': 'application/json' }
        };
        if (data) options.body = JSON.stringify(data);

        const response = await fetch(`${API_BASE}${endpoint}`, options);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Ocurrió un error en el servidor');
        }

        return result;
    } catch (error) {
        console.error(`API Error (${method} ${endpoint}):`, error);
        throw error;
    }
}

export function get(endpoint) {
    return request(endpoint, 'GET');
}

export function post(endpoint, data) {
    return request(endpoint, 'POST', data);
}

export function put(endpoint, data) {
    return request(endpoint, 'PUT', data);
}

export function del(endpoint) {
    return request(endpoint, 'DELETE');
}
