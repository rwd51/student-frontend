import { handleLogout } from './auth';

class AgentApi {
  static async get(endpoint: string) {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_REACT_APP_PRIYO_WALLET_AUTH_BASE || ''
      }${endpoint}`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'x-api-key': process.env.NEXT_PUBLIC_REACT_APP_API_KEY || '',
        },
      }
    );

    if (!response.ok) {
      // Handle authentication errors
      if (response.status === 401 || response.status === 403) {
        console.error(`Authentication error: ${response.status}`);
        handleLogout();
        throw new Error(`Authentication failed: ${response.status}`);
      }
      throw new Error(`API request failed: ${response.status}`);
    }

    return {
      data: await response.json(),
    };
  }

  static async post(endpoint: string, data: any) {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_REACT_APP_PRIYO_WALLET_AUTH_BASE || ''
      }${endpoint}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'x-api-key': process.env.NEXT_PUBLIC_REACT_APP_API_KEY || '',
        },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      // Handle authentication errors
      if (response.status === 401 || response.status === 403) {
        console.error(`Authentication error: ${response.status}`);
        handleLogout();
        throw new Error(`Authentication failed: ${response.status}`);
      }
      throw new Error(`API request failed: ${response.status}`);
    }

    return {
      data: await response.json(),
    };
  }

  static async patch(endpoint: string, data: any) {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_REACT_APP_PRIYO_WALLET_AUTH_BASE || ''
      }${endpoint}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'x-api-key': process.env.NEXT_PUBLIC_REACT_APP_API_KEY || '',
        },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      // Handle authentication errors
      if (response.status === 401 || response.status === 403) {
        console.error(`Authentication error: ${response.status}`);
        handleLogout();
        throw new Error(`Authentication failed: ${response.status}`);
      }
      throw new Error(`API request failed: ${response.status}`);
    }

    return {
      data: await response.json(),
    };
  }

  static async delete(endpoint: string) {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_REACT_APP_PRIYO_WALLET_AUTH_BASE || ''
      }${endpoint}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'x-api-key': process.env.NEXT_PUBLIC_REACT_APP_API_KEY || '',
        },
      }
    );

    if (!response.ok) {
      // Handle authentication errors
      if (response.status === 401 || response.status === 403) {
        console.error(`Authentication error: ${response.status}`);
        handleLogout();
        throw new Error(`Authentication failed: ${response.status}`);
      }
      throw new Error(`API request failed: ${response.status}`);
    }
  }

  static async put(endpoint: string, data: any) {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_REACT_APP_PRIYO_WALLET_AUTH_BASE || ''
      }${endpoint}`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'x-api-key': process.env.NEXT_PUBLIC_REACT_APP_API_KEY || '',
        },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      // Handle authentication errors
      if (response.status === 401 || response.status === 403) {
        console.error(`Authentication error: ${response.status}`);
        handleLogout();
        throw new Error(`Authentication failed: ${response.status}`);
      }
      throw new Error(`API request failed: ${response.status}`);
    }
  }

  static async postFormData(endpoint: string, formData: FormData) {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_REACT_APP_PRIYO_WALLET_AUTH_BASE || ''
      }${endpoint}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'x-api-key': process.env.NEXT_PUBLIC_REACT_APP_API_KEY || '',
        },
        body: formData,
      }
    );

    if (!response.ok) {
      // Handle authentication errors
      if (response.status === 401 || response.status === 403) {
        console.error(`Authentication error: ${response.status}`);
        handleLogout();
        throw new Error(`Authentication failed: ${response.status}`);
      }
      throw new Error(`API request failed: ${response.status}`);
    }

    return {
      data: await response.json(),
    };
  }

  static async patchFormData(endpoint: string, formData: FormData) {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_REACT_APP_PRIYO_WALLET_AUTH_BASE || ''
      }${endpoint}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'x-api-key': process.env.NEXT_PUBLIC_REACT_APP_API_KEY || '',
        },
        body: formData,
      }
    );

    if (!response.ok) {
      // Handle authentication errors
      if (response.status === 401 || response.status === 403) {
        console.error(`Authentication error: ${response.status}`);
        handleLogout();
        throw new Error(`Authentication failed: ${response.status}`);
      }
      throw new Error(`API request failed: ${response.status}`);
    }

    return {
      data: await response.json(),
    };
  }
}

export default AgentApi;
