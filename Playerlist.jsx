import React from 'react'
import player from './player'
import Player from './Playerr'



const Playerlist = () => {
  return (
    <div>
      {player.map((el)=><Player{... player}  />)}
      
      
    </div>
  )
}

export default Playerlist

