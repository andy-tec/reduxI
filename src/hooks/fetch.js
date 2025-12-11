import { useEffect, useState } from "react";
import axios from "axios";

const useFetch = (artist) =>{

    const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

useEffect(()=>{
    const artistClean = artist.toString().toLowerCase().replace(" ","_");
    const fetchData = async () =>{
    try{
        const resolve = await axios.get(`https://www.theaudiodb.com/api/v1/json/123/searchalbum.php?s=${artistClean}`);
        setData(resolve.data.album);
        setError(false);
    }catch(error){
        setData(null);
        setError("Error ocurrido");
    }
    finally{
        setLoading(false);
    };
}
fetchData();
},[artist])

return {data, loading, error};

}

export default useFetch;
