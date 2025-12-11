import styled from "styled-components";

const HeaderStyle = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    align-items: start;
    box-sizing:border-box;
`

const LibraryStyle= styled.section`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 55em;
    box-sizing: border-box;
`

const LibraryPersonalStyle= styled.section`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center
`

export{HeaderStyle, LibraryStyle, LibraryPersonalStyle}