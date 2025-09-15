import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const signup = async (data: any) => {
    try{
        const token = await localStorage.getItem('authToken');
        const req = await api.post('/register', data, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        return req;
    } catch(err) {
        console.error('Error registering user => ', err);
        return {status: 500};
    }
}

export const login = async (data: any) => {
    try{
        const req = await api.post('/login', data, {});
        return req;
    } catch(err) {
        console.error('Error user login => ', err);
        return {status: 500};
    }
}

export const authenticate = async (token: string) =>  {
    try {
        const req = await api.get('/authenticate/me', {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        return req;
    }catch(err)  {
        console.error('Error while authenticating => ', err);
        return {status: 500};
    }
}

export const getService = async () =>  {
    try {
        const req = await api.get('/shops', {});
        return req;
    }catch(err)  {
        console.error('Error while getting services => ', err);
        return {status: 500};
    }
}

export const bookAppointment = async (id: number, data: any) => {
    try{
        const token = await localStorage.getItem('authToken');
        const req = await api.post(`/book-appointment/${id}`, data, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        return req;
    } catch(err) {
        console.error('Error booking appointment => ', err);
        return {status: 500};
    }
}

export const getAppointments = async () => {
    try{
        const token = await localStorage.getItem('authToken');
        const req = await api.get('/appointments', {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        return req;
    } catch(err) {
        console.error('Error while fetching appointments => ', err);
        return {status: 500};
    }
}

export const acceptAppointment = async (id: number) => {
    try{
        const token = await localStorage.getItem('authToken');
        const req = await api.post(`/accept-appointment/${id}`, null, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        return req;
    } catch(err) {
        console.error('Error accept appointment => ', err);
        return {status: 500};
    }
}

export const rejectAppointment = async (id: number) => {
    try{
        const token = await localStorage.getItem('authToken');
        const req = await api.post(`/reject-appointment/${id}`, null, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        return req;
    } catch(err) {
        console.error('Error reject appointment => ', err);
        return {status: 500};
    }
}

export const isLoggedIn = async () => {
    const authToken = await localStorage.getItem('authToken');

    if(!authToken) {
        return false;
    }

    const user =  await getUser(authToken);
    localStorage.setItem('role', user?.role?.name);

    return user?.is_logged_in;
}

export const setAuthToken  = (data: string) => {
    localStorage.setItem('authToken',data);
}


const getUser = async (token: string) => {
    const authenticated = await authenticate(token);

    if(authenticated.status === 200 && authenticated.data) {
        return authenticated.data;
    }else {
        return {is_logged_in: false}
    }
}

export const logOut = async () => {
    try{
        const token = await localStorage.getItem('authToken');
        const req = await api.get('/logout', {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        return req;
    } catch(err) {
        console.error('Error while logging out => ', err);
        return {status: 500};
    }
}
