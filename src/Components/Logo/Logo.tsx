import Logo from '../../assets/logo.png'

export default function LogoImg() {
  return (
        <div className='flex flex-col items-end'>
                    <div className='text-center'>
                        <img src={Logo} alt='logo-img' className='w-20'></img>
                        <p className='font-bold text-blue-900 text-xl'>Safarni</p>
                    </div>
        </div>
  )
}
