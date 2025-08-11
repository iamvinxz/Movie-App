import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
const Header = () => {
    return ( 
        <header className='bg-[#121212] py-5'>
            <nav className="py-5">
                <ul className='flex justify-center gap-8 text-white cursor-pointer'>
                    <li>Home</li>
                    <li>Genre</li>
                    <li>Movies</li>
                    <li>TV Series</li>
                </ul>
            </nav>

            <section className='flex justify-center text-center my-20'>
                <div className='flex flex-col gap-20'>
                    <div>
                        <h1 className='text-5xl font-bold text-red-400'>BingeBox</h1>
                        <p className='text-white text-sm py-[6px]'>Your Next Binge Starts Here</p>
                    </div>
                    <div className=''>
                        <button className='bg-[#242424] p-2 mr-[10px] rounded'><FontAwesomeIcon icon={faMagnifyingGlass} /></button>
                        <input className='w-[30rem] h-[2.4rem] text-white outline-none border-[#242424] border-1 px-[10px] rounded' type="text" placeholder="Search"/>
                    </div>
                </div>
            </section>
        </header> 
    );
}
export default Header;