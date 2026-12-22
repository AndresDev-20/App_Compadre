'use client'
import { useState } from 'react'
import Atrapar from '@/componentes/Atrapar'
import BotonMusica from '@/componentes/BotonMusica'
import Canciones from '@/componentes/Canciones'
import Chat from '@/componentes/Chat'
import Corazon from '@/componentes/Corazon'
import Inicio from '@/componentes/Inicio'
import Osos from '@/componentes/Osos'
import Jardin from '@/componentes/Jardin'
import TeAmo from '@/componentes/TeAmo'
import Cielo from '@/componentes/Cielo'
import Constelacion from '@/componentes/Constelacion'
import Contador from '@/componentes/Contador'
import PocoAPoco from '@/componentes/PocoAPoco'
import Portada from '@/componentes/Portada'
import Viaje from '@/componentes/Viaje'
import { useMusica } from '@/componentes/useMusica'

export default function Pagina() {
  const musica = useMusica()
  const [paso, setPaso] = useState('inicio') // inicio | abriendo | dentro
  const cerrada = paso === 'inicio'
  return (
    <main className="pagina">
      <Cielo />
      {paso !== 'dentro' && <Inicio alIniciar={() => { musica.poner(0); setPaso('abriendo') }} alSalir={() => setPaso('dentro')} />}
      <div inert={cerrada}>
      <Portada key={cerrada ? 'espera' : 'lista'} />
      <PocoAPoco />
      <Contador />
      <TeAmo />
      <Chat />
      <Osos />
      <Atrapar />
      <Jardin />
      <Constelacion />
      <Corazon />
      <Canciones musica={musica} />
      <Viaje />
      </div>
      {!cerrada && <BotonMusica musica={musica} />}
    </main>
  )
}
