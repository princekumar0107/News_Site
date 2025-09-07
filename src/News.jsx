//Practice fetch api
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./news.css";

function News(props) {
  const [newsItem, setNewsItem] = useState([]);

  useEffect(() => {
    axios.get(`https://newsapi.org/v2/everything?q=${props.category}&language=hi&apiKey=dc2ae71b270d4c00bd552afc7a04b29e`).then((res) => {
        setNewsItem(res.data.articles || []);
      })
      .catch((err) => console.log(err));
  }, [props.category]);

  return (
    <div className="main">
      {newsItem.map((pro, i) => (
        <div key={i} className="data">
          <img src={pro.urlToImage} alt="news" className="idata" />
          <div className="content">
            <h2>{pro.title}</h2>
            <p>{pro.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default News;



// import React from 'react'
// import {useState, useEffect} from 'react'
// import axios from 'axios'
// import './news.css'

// function News(props) {
//   let [newsItem, setnewsItem]=useState()
//   useEffect(()=>{
//     axios.get(`https://newsapi.org/v2/everything?q=${props.category}&language=hi&apiKey=dc2ae71b270d4c00bd552afc7a04b29e`).then((res)=>{
//       setnewsItem(res.data.articles)
//     })
//   },[props.category])
//   return (
//     <>
//       {newsItem?<div className='main'>
//         {newsItem.map((pro)=>{
//           return(
//             <div className='data'>
//               <img src={pro.urlToImage} alt='...' className='idata'/>

//               <div className='content'>
//                 <h2>{pro.title}</h2>
//                 <p>{pro.description}</p>
//               </div>
//             </div>
//           )
//         })}
//       </div>:""}
//     </>
//   )
// }

// export default News

