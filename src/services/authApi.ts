
import axios from 'axios';
import config from '../../../config';
import { AuthStore } from '../stores/AuthStore';
import { UserStore } from '../../stores/userStore';
import { generateDemoUser } from '../../data/demo-data';
const AuthApi = () => {


    const login = async (email: string, password: string, hasSignedUp: CallableFunction) => {

        if (config.env === "development") {

            AuthStore.getState().isLoggedIn = true
            AuthStore.getState().userType = "student"
            const user = generateDemoUser("student");
            AuthStore.getState().userId = user._id;
            UserStore.getState().setProfile(user);
            return user
        }

        const user: any = axios.post('/api/auth/login', { email, password })
            .then(response => {
                console.log('Login successful:', response.data);
            })
            .catch(error => {
                console.error('Login failed:', error);
            });

        return user

    }

    return { login, } as const
}