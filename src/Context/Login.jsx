import { useForm } from "react-hook-form"
import Button from "../Component/Button"
import { useNavigate } from "react-router-dom"


export default function Login() {
    const initialState = { name: '', password: '' }
    const { register, formState: { errors }, handleSubmit } = useForm({
        defaultValues: initialState
    })
    const navigate = useNavigate()
    const handleLogin = (data) => {
        const savedUser = JSON.parse(localStorage.getItem('user'));

        if (data.name === savedUser.name && data.password === savedUser.password) {
            alert('log In Successfull')
            navigate('/')
        }
        else {
            alert("Invalid credentials. Please try again.");
        }
    }
    return (
        <>
            <h2 className="text-center">Please Log In to Proceed</h2>
            <div className="container">
                <form action="" onSubmit={handleSubmit(handleLogin)}>
                    <div className="row">
                        <div className="col-lg-4 col-md-4 col-sm-6">
                            <input className={`form-control ${errors.name ? 'is-invalid' : ""}`} type="text" placeholder="Enter Your Name" {...register('name', { required: 'Name is required for log in' })} />
                            {errors.name && <p className='text-danger'>{errors.name.message}</p>}
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-6">
                            <input type="tel" className={`form-control ${errors.password ? 'is-invalid' : ""}`} placeholder="Enter Password"
                                {...register('password', { required: 'password is required' })} />
                            {errors.password && <p className='text-danger'>{errors.password.message}</p>}
                        </div>
                        <div className="row">
                            <div className="col-3">
                                <button type="submit" className="btn btn-success btn-sm mt-2">Log in</button>
                            </div>
                        </div>
                    </div></form>
            </div>
        </>
    )
}
