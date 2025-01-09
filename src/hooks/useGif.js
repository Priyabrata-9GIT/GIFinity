import React from "react";
import { useEffect ,useState} from "react";
import axios from "axios";

const API_KEY=process.env.REACT_APP_GIPHY_API_KEY;
function useGif(tag){
    const[gif,setGif]= useState("")
    const[loading,setLoading] = useState('false');

    const tagUrl = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
const randomUrl = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;

   
   // console.log("APIkey", API_KEY);
  
    async function fetchData(tag) {
        setLoading(true)
       
       const {data}= await axios.get(tag?tagUrl:randomUrl);
        //console.log(output);
        const imageSource = data.data.images.downsized_large.url;
       // console.log(imageSource);
       setGif(imageSource)        
        setLoading(false)
    }
 
    useEffect(()=>{
        fetchData(tag);
    },[])

    return {gif,loading,fetchData}

   
   
}

export default useGif;