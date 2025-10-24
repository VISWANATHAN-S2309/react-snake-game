import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const Home = () => {
    const[highestScore,sethighestscore]=useState(0);
    const[lastplayed,setlastplayed]=useState(0);
    const navigate=useNavigate();

    useEffect(()=>{
      const fetchgame=async()=>{
          const res=await axios.get("http://127.0.0.1:5500/game");
           const data = res.data[0] || { highestScore: 0, recentScore: 0, gamePlayed: 0, lastPlayed: 0 };
          sethighestscore(data.highestScore);
          setlastplayed(data.lastPlayed);


      }
      fetchgame();
    },[])
    const handleclick=()=>{
        navigate("/game");
    }
  return (
    <>
      <div className="container">
        <h1>Snake game</h1>
        <p>highestscore:{highestScore}</p>
        <p>last played:{new Date(lastplayed).toLocaleString()}</p>
        <button onClick={handleclick}>Play</button>

      </div>
    </>
  )
}

export default Home
