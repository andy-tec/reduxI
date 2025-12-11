import { Route, Routes } from "react-router-dom"
import SearchSong from "../songSearch/search"
import DataSong from "../songList/findSong"

const LinksNav = () =>{
    return(
        <Routes>
            <Route path="/" element={<SearchSong/>}></Route>
            <Route path="/search" element={<DataSong/>}></Route>
        </Routes>
    )
}

export default LinksNav