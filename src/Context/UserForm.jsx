import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'

export default function UserForm() {
    const initailValue = { name: '', address: '', phone: '', password: '' }
    const { reset, handleSubmit, formState: { errors }, register } = useForm({
        defaultValues: initailValue
    })
    const [addUser, setAddUser] = useState([])
    const navigate = useNavigate()
    const handleAdd = (data) => {
        console.log(data)
        setAddUser((pre) => [...pre, data])
        localStorage.setItem('user', JSON.stringify(data))
        alert('User Is Created')
        navigate('/')
    }
    return (
        <>
            <h2 className='text-center'>Create Your  Profile</h2>
            <form onSubmit={handleSubmit(handleAdd)}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <label className="form-label">Full Name</label>
                            <input type="text" {...register('name', { required: 'Name is required' })} className={`form-control ${errors.name ? 'is-invalid' : ""}`} placeholder="John Doe" />
                            {errors.name && <p className='text-danger'>{errors.name.message}</p>}
                        </div>
                        <div className="col-lg-6">
                            <label className="form-label">Address</label>
                            <textarea className={`form-control ${errors.address ? 'is-invalid' : ""}`} rows="3" placeholder="123 Main St" {...register('address', { required: 'Address is required' })} />
                            {errors.address && <p className='text-danger'>{errors.address.message}</p>}
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-6">
                            <label className="form-label">Phone</label>
                            <input type="tel" className={`form-control ${errors.phone ? 'is-invalid' : ""}`} placeholder="9876543210"
                                {...register('phone', { required: 'Phone is required' })} />
                            {errors.phone && <p className='text-danger'>{errors.phone.message}</p>}
                        </div>
                        <div className="col-lg-6">
                            <label className="form-label">Password</label>
                            <input type="tel" className={`form-control ${errors.password ? 'is-invalid' : ""}`} placeholder=""
                                {...register('password', { required: 'password is required' })} />
                            {errors.password && <p className='text-danger'>{errors.password.message}</p>}
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-3">
                            <button type="submit" className="btn btn-success btn-sm mt-2">
                                Create User
                            </button>
                        </div>
                        <div className="col-3">
                            <button type="reset" className="btn btn-danger btn-sm mt-2" onClick={() => reset()}>
                                ResetForm
                            </button>
                        </div>
                    </div>
                </div>



            </form>
        </>
    )
}
