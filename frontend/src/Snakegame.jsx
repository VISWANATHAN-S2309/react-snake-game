import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const Snakegame = () => {
    const canvasref=useRef(null);
    const boxsize=20;
    const walls=[
        {x:160,y:100},
        {x:170,y:100},
        {x:180,y:100},
        {x:190,y:100},
        {x:200,y:100},
        {x:210,y:100},
        {x:220,y:100},
        {x:230,y:100},
        {x:240,y:100},
        {x:250,y:100},
        {x:260,y:100},
        {x:270,y:100},
        {x:280,y:100},

        {x:160,y:110},
        {x:160,y:120},
        {x:160,y:130},
        {x:160,y:140},
        {x:160,y:150},
        {x:160,y:160},
        {x:160,y:170},
        {x:160,y:180},
        {x:160,y:190},
        {x:160,y:200},
        
        {x:160,y:490},
        {x:160,y:500},
        {x:160,y:510},
        {x:160,y:520},
        {x:160,y:530},
        {x:160,y:540},
        {x:160,y:550},
        {x:160,y:560},
        {x:160,y:570},
        {x:160,y:580},
        {x:160,y:590},
        
        {x:170,y:590},
        {x:180,y:590},
        {x:190,y:590},
        {x:200,y:590},
        {x:210,y:590},
        {x:220,y:590},
        {x:230,y:590},
        {x:240,y:590},
        {x:250,y:590},
        {x:260,y:590},
        {x:270,y:590},
        {x:280,y:590},



        {x:970,y:590},
        {x:980,y:590},
        {x:990,y:590},
        {x:1000,y:590},
        {x:1010,y:590},
        {x:1020,y:590},
        {x:1030,y:590},
        {x:1040,y:590},
        {x:1050,y:590},
        {x:1060,y:590},
        {x:1070,y:590},
        {x:1080,y:590},
        {x:1090,y:590},
        {x:1100,y:590},

        {x:1100,y:580},
        {x:1100,y:570},
        {x:1100,y:560},
        {x:1100,y:550},
        {x:1100,y:540},
        {x:1100,y:530},
        {x:1100,y:520},
        {x:1100,y:510},
        {x:1100,y:500},
        {x:1100,y:490},
        {x:1100,y:480},

        {x:1100,y:180},
        {x:1100,y:190},
        {x:1100,y:200},
        {x:1100,y:170},
        {x:1100,y:160},
        {x:1100,y:150},
        {x:1100,y:140},
        {x:1100,y:130},
        {x:1100,y:120},
        {x:1100,y:110},
        {x:1100,y:100},

        {x:1100,y:100},
        {x:1090,y:100},
        {x:1080,y:100},
        {x:1070,y:100},
        {x:1060,y:100},
        {x:1050,y:100},
        {x:1040,y:100},
        {x:1030,y:100},
        {x:1020,y:100},
        {x:1010,y:100},
        {x:1000,y:100},
        {x:980,y:100},
        {x:970,y:100},
        
        
        {x:400,y:340},
        {x:410,y:340},
        {x:420,y:340},
        {x:430,y:340},
        {x:440,y:340},
        {x:450,y:340},
        {x:460,y:340},
        {x:470,y:340},
        {x:480,y:340},
        {x:490,y:340},

        {x:750,y:340},
        {x:760,y:340},
        {x:770,y:340},
        {x:780,y:340},
        {x:790,y:340},
        {x:800,y:340},
        {x:810,y:340},
        {x:820,y:340},
        {x:830,y:340},
        {x:840,y:340},

        

              
    ]
    const[score,setscore]=useState(0);
    const scoreRef=useRef(0);
    const[highestscore,sethighestscore]=useState(0);
    const[board,setboard]=useState(false);
    const navigate=useNavigate();
     
    useEffect(()=>{
        const fetchscore=async()=>{
           try{
            const res=await axios.get("http://127.0.0.1:5500/highscore");
            sethighestscore(res.data.highestScore||0);
        }
        catch(err){
            console.log(err);
        }
        }
        fetchscore();
    },[])
    const gohome=()=>{
        navigate("/");
    }
    useEffect(()=>{
        if(board){
            return;
        }
        const canvas=canvasref.current;
        const ctx=canvas.getContext("2d");

        canvas.width=1323;
        canvas.height=723;
        const width=canvas.width;
        const height=canvas.height;
        let snake=[{
            x:200,y:300
         }]
        let food={x:400,y:100}
        let direction='RIGHT';
        let speed=100;
        const movesnake=()=>{
            const head={...snake[0]};
            if(direction==='RIGHT'){
                 head.x+=boxsize;
            }
            if(direction==='LEFT'){
                head.x-=boxsize;
            }
            if(direction==='UP'){
                 head.y-=boxsize;
            }
            if(direction==='DOWN'){
                  head.y+=boxsize;
            }
            snake.unshift(head);

            if(head.x==food.x&&head.y==food.y){
                setscore(prev => {
            scoreRef.current = prev + 1;
            return prev + 1;
        });
                assignfood();
            }
            else{
                snake.pop();
            }
        }
        const assignfood=()=>{
           let x=Math.floor(Math.random()*(width/boxsize))*boxsize;
           let y=Math.floor(Math.random()*(height/boxsize))*boxsize;
           while(snake.some(seg=>seg.x==x&&seg.y==y)||walls.some(s=>s.x==x&&s.y==y)){
            x=Math.floor(Math.random()*(width/boxsize))*boxsize;
            y=Math.floor(Math.random()*(height/boxsize))*boxsize;
           }
           food={x,y};
        }
        const checkcollison=()=>{
             const head=snake[0];
             if(walls.some(s=>s.x==head.x&&s.y==head.y)){
                return true;
             }
             if(head.x < 0 || head.x >= width || head.y < 0 || head.y >= height){
                return true;
             }
             for(let i=1;i<snake.length;i++){
                if(head.x==snake[i].x &&head.y==snake[i].y){
                    return true;
                }
             }
             return false;
        }
        const changedirection=(e)=>{
            if(e.key==="ArrowDown"&&direction!=="UP"){
                direction="DOWN";
            }
            if(e.key==="ArrowUp"&&direction!=="DOWN"){
                direction="UP";
            }
            if(e.key==="ArrowRight"&&direction!=="LEFT"){
                direction="RIGHT";
            }
            if(e.key==="ArrowLeft"&&direction!=="RIGHT"){
                direction="LEFT";
            }
        }
        document.addEventListener('keydown',changedirection);
       

        const drawsnake = () => {
    snake.forEach((s, idx) => {
        if(idx === 0){
            ctx.fillStyle = "#ff0000";
        } else {
            const greenValue = 50 + Math.floor((205 * idx) / snake.length);
            ctx.fillStyle = `rgb(0, ${greenValue}, 0)`;
        }
        ctx.fillRect(s.x, s.y, boxsize, boxsize);
        ctx.strokeStyle = "#003300";
        ctx.lineWidth = 2;
        ctx.strokeRect(s.x, s.y, boxsize, boxsize);
    });
}
        const drawfood=()=>{
            ctx.fillStyle="#fd0707ff";
            ctx.fillRect(food.x,food.y,boxsize,boxsize);
        }
        const drawgrid=()=>{
            ctx.strokeStyle="#3dc10dff";
            ctx.fillStyle="#41e107ff";
            for(let x=0;x<width;x+=boxsize){
                for(let y=0;y<height;y+=boxsize){
                    ctx.strokeRect(x,y,boxsize,boxsize);
                    ctx.fillRect(x,y,boxsize,boxsize);
                }
            }
        }
        const drawwalls=()=>{
            ctx.fillStyle="#ceff0cff";
            walls.forEach((w)=>ctx.fillRect(w.x,w.y,boxsize,boxsize));
        }
        const drawborder=()=>{
            ctx.lineWidth=24;
            ctx.strokeStyle="#ceff0cff";
            ctx.strokeRect(0,0,canvas.width,canvas.height);
             
        }
        const drawboard=()=>{
            ctx.clearRect(0,0,canvas.width,canvas.height);
            drawgrid();
            drawborder();
            drawwalls();
            drawfood();
            drawsnake();
        }
        drawboard();
        const gameloop=()=>{
            if(checkcollison()){
                alert("gameover");
                snake=[{x:200,y:200}];
                direction="RIGHT";
                setboard(true);
                
                axios.post("http://127.0.0.1:5500/updatescore",{score:scoreRef.current})
                .then(res=>{
                    sethighestscore(res.data.highestScore||0);
                })
                .catch(err=>console.error(err));


                setscore(0);
                assignfood();
                
            }
            else{
              movesnake();
            drawboard();
            }
            

        }
        const interval=setInterval(gameloop,speed);
       return () => {
  clearInterval(interval);
  document.removeEventListener('keydown', changedirection);
};


    },[board]);
    
  return (
    <>
       <div className="main">
        {!board&&
            (<><div className="sub">
             <p className='p1'>Score:{score}</p>
        <h1>Snake game</h1>
        <p className='p2'>Highest Score:{highestscore}</p>
        </div>
        <canvas ref={canvasref}></canvas></>)}
        {board&&(<>
           <p>Your Score:{scoreRef.current}</p>
           <p>Highest Score:{highestscore}</p>
           <button onClick={()=>setboard(false)}>Replay</button>
           <button onClick={gohome}>Home</button>
           </>)}
       </div>
    </>
  )
}

export default Snakegame
