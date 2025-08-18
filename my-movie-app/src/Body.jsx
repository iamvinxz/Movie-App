import useFetchData from "./FetchData";
import LoadingScreen from "./LoadingScreen";

const Body = () => {

    const {data, isLoading, isError, error} = useFetchData()

    if (isLoading) return <LoadingScreen/>

    return ( 
        <main className="flex justify-center">
            <div className="bg-[#242424] max-w-[90rem] w-[90vw] grid grid-cols-4 gap-4 p-4 m-4 rounded-lg">
                {data.results.map(movie => 
                <div key={movie.id} className="flex flex-col items-center bg-[#181818] p-4 rounded-lg hover:bg-[#2f2f2f] transition duration-300">
                    <img className="w-full h-auto rounded-lg" src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}/>
                    <span className="mt-2 text-white font-bold">{movie.title}</span>
                </div>)}
            </div>
        </main>
    );
}
 
export default Body;