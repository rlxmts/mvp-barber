import React from 'react'
import styled from 'styled-components'
import { IoLogoWhatsapp } from "react-icons/io";

const ContainerPerfil = styled.div`
    display: flex; 
    justify-content: center;
    align-items: center;
    gap: 10px;
`

const NomeDaLoja = styled.h1`
    font-size: 25px;
    margin: 1rem 0;
`

const IconeWpp = styled.a`
`

const NomeLoja = ({nome, wpp}) => {
  return (
    <ContainerPerfil>
        <NomeDaLoja>
        {nome}
        </NomeDaLoja>
        <IconeWpp 
            target='_blank'  
            href={`https://wa.me/55${wpp}`}
            rel='noopener noreferrer'
        >
            <IoLogoWhatsapp size={25} fill='#02DF82'/>
        </IconeWpp>
    </ContainerPerfil>
  )
}

export default NomeLoja
