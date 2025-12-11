import styled from "styled-components";

const ContainerSection=styled.div`
    display:flex;
    flex-direction: column;
    gap:0.5em;
`

const PersonalSection = styled.div`
    display: flex;
    flex-direction:row;
    width: 23em;
    height:7em;
    border: solid 0.2em;
`

const InfoSection = styled.div`
    display: flex;
    width: 17em;
    flex-direction:column;
    justify-content: center;
`

const ImagenSection = styled.img`
    height:100%;
    width:6em;

`
const TittleSection = styled.h2`
    font-size:0.9em;
    align-self: center;
`

const DescriptionSection = styled.p`
    font-size:0.9em;
    align-self: center;
`

const ButtonSection = styled.button`
    align-self: center;
    width:17em;
    margin-bottom:0.5em;
`

export{PersonalSection,ImagenSection,TittleSection, DescriptionSection, ButtonSection, ContainerSection, InfoSection}