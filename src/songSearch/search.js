import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

const SearchSong = () =>{

    const navigate = useNavigate();
    const [inputData, setInputData]=useState({
        name:"",
    });
    const handleChange = (e) =>{
        setInputData({name:e.target.value});
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        if (inputData.name==="") return
        const searchClean = encodeURIComponent(inputData.name);
        navigate(`/search?data=${searchClean}`)
    }

    useEffect(()=>{
        console.log(inputData)
    },[inputData])

    return(
        <div>
            <form onSubmit={handleSubmit} >
                <input value={inputData.name} onChange={handleChange} type="text" placeholder="Ingrese un artista">
                </input>
                <button>BUSCAR</button>
            </form>
        </div>
    )
}

export default SearchSong;