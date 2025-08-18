import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

const useFetchData = () => {

  const getData = async() => {
    const response = await axios.get('https://api.themoviedb.org/3/discover/movie', {
      params: {
        api_key: import.meta.env.VITE_TMDB_API_KEY,
        sort_by: 'popularity.desc'
      }
    })
    return response.data
  }

  const {data, isLoading, isError, error} = useQuery({
    queryKey: ['movies'],
    queryFn: getData
  })    

  console.log(data)

  return {data, isLoading, isError, error}
}
export default useFetchData