import { useDispatch, useSelector } from "react-redux";
import { delateSong } from "../redux/libraryActions";
import { PersonalSection, DescriptionSection, InfoSection, TittleSection, ImagenSection, ButtonSection, ContainerSection} from "./styles";

const DataLibrary = () => {

    const librarySongs = useSelector(state => state.cancion.songDetails)

    const dispatch = useDispatch();

    const handleClick = (song) => {
        dispatch(delateSong(song));
    }

    return (
        <ContainerSection>
            {librarySongs?.map(song =>
                <PersonalSection key={song?.idAlbum}>
                    <ImagenSection src={song?.strAlbumThumb}></ImagenSection>
                    <InfoSection>
                        <TittleSection>{song?.strAlbum}</TittleSection>
                        <DescriptionSection>{song?.strGenre ? song.strGenre : "Sin datos"}</DescriptionSection>
                        <ButtonSection onClick={() => handleClick(song)}>ELIMINAR</ButtonSection>
                    </InfoSection>
                </PersonalSection>
            )}
        </ContainerSection>
    )

}

export default DataLibrary;