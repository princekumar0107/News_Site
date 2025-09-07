import './news.css'
function NewsItem(props) {
  return (
    <>
    <div className='newsItem'>
       <img src={props.imagedata} alt='....' className='idata'/>
       <div className='data'>
          <h2>{props.title}</h2>
          <p>{props.dec}</p>
          {/* <p>{props.content}</p> */}

       </div>


    </div>
    </>
  )
}

export default NewsItem