import { useSearchParams } from "react-router-dom";
import useFetch from "../hooks/fetch";
import { useEffect, useState } from "react";
import SearchSong from "../songSearch/search";
import {useDispatch} from "react-redux";
import { addSong } from "../redux/libraryActions";
import { SongSection,SongsSingle,SongDetails,SongTittle,SongsImg, SongButton, PrincipalSection} from "./styles";

const DataSong = () =>{
    const dispatch = useDispatch();
    const [navigateData] = useSearchParams();
    const queryNavigate = (navigateData.get("data")??"").toString().toLowerCase().replace(/\s+/g,"_");
    const{data, loading, error} = useFetch(queryNavigate);
    const [result, setResult]=useState([]);

    useEffect(()=>{
        if (data===null) return
        setResult(data)
    },[data])

    const handleClick = (songIndividual) =>{
        dispatch(addSong(songIndividual));
    }

    if(loading){
        return(
            <div>
                <SearchSong></SearchSong>
                <p>CARGANDO DATOS</p>
            </div>
        )
    }

    if(error){
        return(
            <div>
                <SearchSong></SearchSong>
                <p>{error}</p>
            </div>
        )   
    }

    return(
        <PrincipalSection>
            <SearchSong></SearchSong>
            <SongSection>
            {data!==null?result.map(song=>
                <SongsSingle key={song.idAlbum}>
                    <SongTittle>{song.strAlbum}</SongTittle>
                    <SongsImg src={song.strAlbumThumb}></SongsImg>
                    <SongDetails>{song.strGenre?song.strGenre:"Sin datos"}</SongDetails>
                    <SongButton onClick={()=>handleClick(song)}>AGREGAR</SongButton>
                </SongsSingle>
            ):
            <p>SIN RESULTADOS</p>
            }
            </SongSection>
        </PrincipalSection>
    )
}

export default DataSong;