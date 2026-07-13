import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Feed = () => {

  const [posts, setPosts] = useState([]);

  useEffect(()=>{

    axios.get('http://localhost:3000/posts')
    .then((res)=>{
      setPosts(res.data.posts)
    }).catch((err)=>{
      console.log(err);
    })

  },[]);



  return (
    <>
      <section className='feed-section'>
        {
          posts.length>0 ? (
            posts.map((post,i)=>{
              return <div className='post-card'>
                  <img src={post.image} alt={post.caption} />
                  <p>{post.caption}</p>
              </div>
            })
          ) : <h3>No posts avaliable.......!</h3>
        }
      </section>
    </>
  )
}

export default Feed;