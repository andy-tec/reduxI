const initialState ={
    songDetails:[],
}

const songsReducer = (state = initialState, action) => {



    switch (action.type) {
        case "ADD_SONG":
            const newSong= action.payload.idAlbum;
            console.log(newSong);
            const duplicated = state.songDetails.some(song=>song.idAlbum===newSong);
            if (!duplicated){
            return{
                ...state,
                songDetails:[...state.songDetails,action.payload],
            }}
            else
            {
                return{
                    ...state,
                }
            };
        case "REMOVE_SONG":
            return{
                ...state,
                songDetails:state.songDetails.filter(song=>song.idAlbum!==action.payload.idAlbum)
            };
        default:
            return state
    }
}

export default songsReducer;