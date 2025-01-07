import axios from "axios"
import { useQuery } from "react-query"
import { BASE_URL } from "../../baseURL"

export default function useGetAllCategories() {
  return useQuery(
     'Categories', async()=>{
        try {
            const res = await axios.get(BASE_URL + '/api/categories')
            // console.log("Categories fetched successfully", res.data?.categories)
            return res.data?.categories
            
        } catch (error) {
            console.log("Error fetching categories", error)
        }
     }
  )
}
