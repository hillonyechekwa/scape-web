
import axios from 'axios';
import config from '../../../config';
import { AuthStore } from '../stores/AuthStore';
// import { UserStore } from '../stores/userStore';
import { generateDemoUser } from '../../data/demo-data';

export const AuthApi = () => {
    const authStore = AuthStore();


    const login = async (email: string, password: string, hasSignedUp: CallableFunction) => {

        if (config.env === "development") {
            const user = generateDemoUser("student");
            authStore.login(true, "student", user);
            hasSignedUp("true");
            return user
        }

        const user: any = axios.post('/api/auth/login', { email, password })
            .then(response => {

                console.log('Login successful:', response.data);
                authStore.login(true, "student", response.data);
                hasSignedUp("true");
            })
            .catch(error => {
                console.error('Login failed:', error);
                hasSignedUp("failed");

            });

        return user

    }

    return { login } as const
}