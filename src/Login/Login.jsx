import React, { useContext } from 'react';
import { useNavigate, useParams } from 'react-router';
import axios from 'axios';
import { AuthContext } from '../AuthContext/AuthContext';

const Login = () => {
    const { role } = useParams();
    const navigate = useNavigate();
    const { numberPassLogin, setUser, setToken } = useContext(AuthContext);

    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value.trim();
        const password = e.target.password.value;

        numberPassLogin(email, password)
            .then((result) => {
                if (!result?.user) return;

                const token = result.user.accessToken;

                if (role === "doctor") {
                    axios
                        .get(`https://medinhospital.vercel.app/doctors/${email}`)
                        .then((res) => {
                            const dbUser = res.data;

                            if (!dbUser) {
                                alert("User not found in database");
                                return;
                            }

                            if (role && dbUser.role !== role) {
                                alert("Wrong login portal");
                                return;
                            }

                            localStorage.setItem("token", token);
                            if (setToken) setToken(token);
                            setUser(dbUser);
                            alert("Login successful");
                            e.target.reset();
                            navigate("/");
                        })
                        .catch((err) => {
                            console.error(err);
                            alert("Failed to verify user role");
                        });
                }

                else {
                    axios
                        .get(`https://medinhospital.vercel.app/users/${email}`)
                        .then((res) => {
                            const dbUser = res.data;

                            if (!dbUser) {
                                alert("User not found in database");
                                return;
                            }

                            if (role && dbUser.role !== role) {
                                alert("Wrong login portal");
                                return;
                            }

                            localStorage.setItem("token", token);
                            if (setToken) setToken(token);
                            setUser(dbUser);
                            alert("Login successful");
                            e.target.reset();
                            navigate("/");
                        })
                        .catch((err) => {
                            console.error(err);
                            alert("Failed to verify user role");
                        });
                }


            })
            .catch((err) => {
                console.error(err);
                alert(err.message || "Invalid email or password");
            });
    };

    return (
        <div className="my-30">
            <div className="flex justify-center">
                <form onSubmit={handleLogin}>
                    <fieldset className="fieldset border border-gray-400 rounded-md p-10">
                        <label className="label">Email</label>
                        <input
                            name="email"
                            type="email"
                            required
                            className="input"
                            placeholder="Email"
                        />

                        <label className="label">Password</label>
                        <input
                            name="password"
                            type="password"
                            required
                            className="input"
                            placeholder="Password"
                        />

                        <div>
                            <a className="link link-hover">Forgot password?</a>
                        </div>

                        <button type="submit" className="btn btn-neutral mt-4">
                            Login
                        </button>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Login;