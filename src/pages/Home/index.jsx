import React from "react" 
import Container from "../../components/Container"
import { Dia } from "../../components/Dia"
import VagasDias from "../../components/VagasDias"
import FotoLoja from "../../components/FotoLoja"
import NomeLoja from "../../components/NomeLoja"

const diasDaSemana = [
  'Hoje',
  'Amanhã',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sabado',
  'Domingo'
]

const Home = () => {
  return (
    <Container>
      <FotoLoja 
        src={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-QPczaf9I6bHotUT1IL56EUGjd8vxekgmHQ&s'}
        alt={'Foto da barbearia'}
      />
      <NomeLoja 
        nome={'Matheus Barber'}
        wpp={47996520334}
      />
      {diasDaSemana.map( dia => (
        <Dia key={dia}>
          {dia}
          <VagasDias>4 vagas</VagasDias>
        </Dia>
      ))}
    </Container>
  )
}

export default Home
