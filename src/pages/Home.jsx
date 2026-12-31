// import { useEffect, useState } from 'react'
// import {useOutletContext} from "react-router-dom"
// import './home.css'
// function Home(){
//     const[data,setData]=useState([])
//     const[loading,setLoading]=useState(true)
//     const[error,setError]=useState(null)
    
//     const {search}=useOutletContext()
    
//     useEffect(()=>{
//         const fetchData=async ()=>{
//             try{
//                 const api_key="8a40b7c2"; 
//                 const response=await fetch(`https://www.omdbapi.com/?apikey=${api_key}&s=${search}`)
//                 const result=await response.json()
//                 setData(result)
//             }
//             // eslint-disable-next-line no-unused-vars
//             catch(err){
//                 setError("failed to fetch api")
//             }
//             finally{
//                 setLoading(false)
//             }

//         }
//         fetchData()
//     },[search])
   
   
    
        
  
//     if(loading)return<h2>LOADING..</h2>
//     if(error)return<h2>{error}</h2>
//     return(
//         <>      
//           <div className="card-container">
//             {
//                 data.Search?.map((movie)=>{
//                     return (
//                       <div className="movie-card" key={movie.imdbID}>
//                         <img
//                           src={
//                             movie.Poster !== "N/A"
//                               ? movie.Poster
//                               : "https://via.placeholder.com/300x450?text=No+Image"
//                           }
//                           alt={movie.Title}
                          
//                           className="movieImg"
//                         />
//                         <h3>{movie.Title}</h3>
//                         <p>{movie.Year}</p>
//                         <button className="details-btn">View Details →</button>
//                       </div>
//                     );

//                 })
//             }
//           </div>
          
//         </>
//     )
// }
// export default Home;
import { useEffect, useState } from 'react'
import {Link, useOutletContext} from "react-router-dom"
import './home.css'
function Home(){
    const[data,setData]=useState([])
    const[loading,setLoading]=useState(false)
    const[error,setError]=useState(null)
    
    const {search}=useOutletContext()
    
    useEffect(()=>{
        if (!search?.trim()) {
            return;
        }

        const fetchData=async ()=>{
            try{
                setLoading(true);
                setError(null);
                const api_key="8a40b7c2"; 
                const response=await fetch(`https://www.omdbapi.com/?apikey=${api_key}&s=${search}`)
                const result=await response.json()
                if (result.Response === "False") {
                    setData([]);
                    setError(result.Error || "No movies found");
                    return;
                }
                setData(result)
            }
            catch(err){
                setError(`failed to fetch api: ${err.message}`)
            }
            finally{
                setLoading(false)
            }

        }
        fetchData()
    },[search])
   
    if(loading)return(
        <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Searching movies...</p>
        </div>
    )
    if(error)return<h2 className="error-msg">{error}</h2>
    return(
        <>      
          <div className="card-container">
            {
                data.Search?.map((movie)=>{
                    return (
                      <div className="movie-card" key={movie.imdbID}>
                        <img
                          src={
                            movie.Poster !== "N/A"
                              ? movie.Poster
                              : "https://via.placeholder.com/300x450?text=No+Image"
                          }
                          alt={movie.Title}
                          
                          className="movieImg"
                        />
                        <h3>{movie.Title}</h3>
                        <p>{movie.Year}</p>
                        <Link className="details-btn" to={`/movie/${movie.imdbID}`}>
                          View Details →
                        </Link>
                      </div>
                    );

                })
            }
          </div>
          
        </>
    )
}
export default Home;
