import axios from "axios"
import { useQuery } from "react-query"
import { BASE_URL } from "../../baseURL"

export default function useGetAllCoupons() {
  return useQuery(
     'Coupons', async()=>{
        try {
            const res = await axios.get(BASE_URL + '/api/coupons')
            // console.log("Categories fetched successfully", res.data?.categories)
            return res.data?.coupons
            
        } catch (error) {
            console.log("Error fetching coupons", error)
        }
     } ,
      {
        retry: 1,
        
          refetchOnWindowFocus: true,
          refetchOnMount: true,
        
      }
  )
}
