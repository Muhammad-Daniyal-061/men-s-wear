import {createContext, useEffect, useState} from "react"



export const JeanContext = createContext();

export function JeanProvider  ({children})  {

    const [jeanData,setJeanData] = useState([])
    const[loading, setLoading] = useState(true)
    const [error,setError] = useState(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("http://localhost:4000/jeans");
        const data = await res.json();
        setJeanData(data);
      } catch (err) {
        console.error("Error fetching jeans:", err);
        setError(err);
      } finally {
        setLoading(false); // ✅ Always stop loading
      }
    }

    fetchData();
  }, []);

return(
    <JeanContext.Provider value={{jeanData,loading,error}} >
        {children}
    </JeanContext.Provider>
)
} 


