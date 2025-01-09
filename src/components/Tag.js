import axios from "axios";
import React, { useEffect, useState } from "react";
import Spinner from "./Spinner";
import useGif from "../hooks/useGif";


const API_KEY=process.env.REACT_APP_GIPHY_API_KEY;

function Tag(){
//    const[gif,setGif]= useState("")
//     const[loading,setLoading] = useState('false');
    const[tag,setTag] = useState("car")
   
//    // console.log("APIkey", API_KEY);
    
//     async function fetchData() {
//         setLoading(true)
//         const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
//        const {data}= await axios.get(url);
//         //console.log(output);
//         const imageSource = data.data.images.downsized_large.url;
//        // console.log(imageSource);
//        setGif(imageSource)        
//         setLoading(false)
//     }

//     useEffect(()=>{
//         fetchData();
//     },[])
const {gif,loading,fetchData} = useGif(tag);
    function clickHandler(){
        fetchData(tag);
   }

    function changeHandler(){

    }
    return(
        <div className="w-1/2  bg-blue-500 rounded-lg border border-black flex flex-col items-center gap-y-5 mt-[15px] " >
            <h1 className="text-2xl underline uppercase font-bold mt-[15px] " > Random {tag} Gif</h1>
           { 

              loading?(<Spinner/>):( <img src={gif} width="450"  height=" 300"></img>) 
              
           }
           
         <input className="w-10/12 bg-yellow-100 text-lg py-2 rounded-lg mb-[3px] text-center "
         onChange={(event)=> setTag(event.target.value)}
         value={tag}   />  
            <button onClick={clickHandler} className="w-10/12 bg-yellow-100 text-lg py-2 rounded-lg mb-[20px]">Generate</button>
        </div>
    )
} 

export default Tag;