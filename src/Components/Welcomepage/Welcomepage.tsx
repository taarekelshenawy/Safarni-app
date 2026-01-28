
import { Link } from 'react-router-dom';
import getStarted_img from '../../assets/getStarted.png';
import LogoImg from '../Logo/Logo';

export default function Login() {
  return (
    <div className='max-w-[80%] mx-auto p-3'>
        <LogoImg/>
        <main className='flex justify-between items-center mt-10'>
            <div className='lg:w-[40%] w-full lg:block hidden bg-gray-100 rounded-3xl'>
                <img src={getStarted_img} alt='getStarted-img'></img>

            </div>
            <div className='lg:w-[45%] w-full text-center flex flex-col gap-6'>
                <h1 className='text-4xl font-bold'>Welcome</h1>
                <p className='text-gray-600  text-xl font-semibold'>Safarni is your all-in-one travel guide. Discover destinations, compare trip prices, book flights, hotels, car rentals, and local tours — all through one interactive experience.</p>
                <div className='flex flex-col gap-3'>
                    <Link to='/register' >
                        <button className='w-full h-12 border rounded-xl font-bold bg-blue-900 text-white hover:scale-100 duration-150 hover:bg-white cursor-pointer hover:text-blue-600'>
                            Sign up
                        </button>
                    </Link> 

                    <Link to='/login'>
                        <button  className='w-full h-12 border rounded-xl font-bold  text-blue-600 hover:scale-100 duration-150 hover:bg-blue-900 cursor-pointer hover:text-white'>
                            Log in
                        </button>
                    </Link>
                </div>
            </div>
        </main>
    </div>
  )
}
