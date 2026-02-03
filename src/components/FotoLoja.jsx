import styled from "styled-components"

const FotoDePerfil = styled.img`
    max-width: 170px;
    border-radius: 50%;
    border: 2px solid #02DF82;
`

const FotoLoja = ({ src, alt }) => {
  return (
    <div>
      <FotoDePerfil src={src} alt={alt} />
    </div>
  )
}

export default FotoLoja

