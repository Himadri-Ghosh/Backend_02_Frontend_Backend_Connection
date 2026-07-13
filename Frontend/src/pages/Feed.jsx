import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Feed = () => {

  const [posts, setPosts] = useState([
    // {
    //   _id:1,
    //   image: "https://wallpapers.com/images/hd/desktop-full-screen-hd-road-lf0cpce6p78mokdu.jpg",
    //   caption: "beautiful scenary"
    // },
  ]);

  useEffect(()=>{
    axios.get('http://localhost:3000/posts')
    .then((res)=>{
      setPosts(res.data.posts)
    }).catch((err)=>{
      console.log(err);
    })
  }, []);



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