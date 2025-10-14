import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

export default function AddUser() {

    let navigate = useNavigate();

    const [user, setUser] = useState({
        name: "", username: "", email: ""
    });

    const [errors, setErrors] = useState([]);

    const { name, username, email } = user;
    console.log(name, username, email);
    const onInputChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });

    };

    const onSubmit = async (e) => {
        e.preventDefault();
        // await axios.post("http://localhost:8080/user", user);
        // navigate("/");
        try {
            await axios.post("http://localhost:8080/user", user);
            navigate("/");
        } catch (error) {
            if (error.response && error.response.status === 400) {
                // Backend trả về danh sách lỗi (mảng)
                setErrors(error.response.data);
                console.error("Validation errors:", error.response.data);
            } else {
                console.error("Unexpected error:", error);
            }
        }
    };
    return (
        <div className='container'>
            <div className='row'>
                <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow'>
                    <h2 className='text-center m-4'>Register User</h2>
                    <form onSubmit={(e) => onSubmit(e)}>
                        <div className='mb-3'>
                            <label htmlFor='Name' className='form-label'>
                                Name
                            </label>
                            <input type={"text"}
                                className="form-control"
                                placeholder='Enter your name'
                                name='name'
                                id='Name'
                                value={name}
                                onChange={(e) => onInputChange(e)}
                            // onChange={onInputChange}
                            />
                        </div>
                        <div className='mb-3'>
                            <label htmlFor='Username' className='form-label'>
                                Username
                            </label>
                            <input type={"text"}
                                className="form-control"
                                placeholder='Enter your username'
                                name='username'
                                id='Username'
                                value={username}
                                onChange={(e) => onInputChange(e)}

                            />
                        </div>
                        <div className='mb-3'>
                            <label htmlFor='Email' className='form-label'>
                                Email
                            </label>
                            <input type={"text"}
                                className="form-control"
                                placeholder='Enter your email'
                                name='email'
                                id='Email'
                                value={email}
                                onChange={(e) => onInputChange(e)}
                            />
                        </div>
                        <button type='submit' className='btn btn-outline-primary'>Submit</button>
                        <Link to="/" className='btn btn-outline-danger mx-2'>Cancel</Link>
                    </form>
                </div>
            </div>
            {/*  */}
            {errors.length > 0 && (
                <div className="alert alert-danger">
                    <ul>
                    {errors.map((err, index) => (
                        <li key={index}>{err.defaultMessage}</li>
                    ))}
                    </ul>
                </div>
            )}
            {/*  */}
        </div>
    )
}
