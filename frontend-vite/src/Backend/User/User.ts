import axios from "axios";

class User {
    private data: {};
    private token : string;
    constructor(props: {}) {
        this.data = props;
    }

    async login(username: string, password: string) {
        const response = await axios.post("http://localhost:5173/login", {
            username: username,
            password: password
        })

        this.token = response.data.token
        localStorage.setItem('token', this.token);
    }

    async logout() {
        const response = await axios.post("http://localhost:5173/logout", {
            token: this.token
        })
    }

}

export default User;