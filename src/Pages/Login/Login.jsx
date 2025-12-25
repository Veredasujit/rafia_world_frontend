import { Link } from 'react-router-dom';


const Login = () => {
  return (
    <>
   

        <div className='w-3/5 mx-auto  m-10 p-2 space-y-20 text-center' >

            <h1 className='text-3xl font-semibold text-center'>Login</h1>

            <div className='flex flex-col gap-3 w-1/2 mx-auto'>
                <input type="text" placeholder='Mobile Number / Email' className='h-14 p-5 shadow-sm shadow-gray-400 rounded-sm' required />
                <input type="password" placeholder='Password' className='h-14 p-5  shadow-sm shadow-gray-400 rounded-sm' required/>
                <p className='mt-1 cursor-pointer font-semibold'>Forgot Password ?</p>
                <p className='mt-5 text-sm'>New to Raffia World ?<span className='font-bold cursor-pointer'><Link to="/signup">Create New Account</Link> </span></p>
            </div>

            <div className='flex  justify-center gap-20'>
            <button className='ring-1 ring-black w-1/5 h-12 text-lg p-2'>Cancel</button>
            <button className='bg-black text-white w-1/5 h-12 text-lg p-2'>Login</button>
            </div>

           

        </div>

      
    </>
  )
}

export default Login;
