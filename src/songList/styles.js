import styled from "styled-components";

const PrincipalSection = styled.div`
    display:flex;
    flex-direction: column;
    align-items: center;
    justify-content: end;
`

const SongSection = styled.section`
    width:55em;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(9.5em, 1fr));
    gap: 1em;
    padding: 2em 0;
    padding-left: 2em;
    box-sizing: border-box;
`
const SongsSingle = styled.section`
    background-color: wheat;
    width: 9em;
    height:16em;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border: solid 0.1em;
    border-radius: 0.5em;
    overflow: hidden;
`;

const SongsImg = styled.img`
    width:100%;
    height:auto;
`;

const SongTittle = styled.h2`
    font-size: 0.9em;
    height: 1.5em;
`;
const SongDetails = styled.p`
    font-size: 0.9em;
    margin: 1em;
    color:rebeccapurple;
`;

const SongButton=styled.button`
    margin-bottom:0.5em;
    cursor: pointer;
`

export {SongSection,SongsSingle,SongsImg,SongTittle,SongDetails, SongButton, PrincipalSection}