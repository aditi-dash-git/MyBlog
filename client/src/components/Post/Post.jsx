import React from 'react'
import './Post.css'
import {format} from "date-fns";

const Post = ({title,summary,content,cover,createdAt,author}) => {
  return (
      <div className="post">
        <div className="image">
        <img
          src={'http://localhost:4000/' + cover}
          alt=""
        />
        </div>
        <div className="texts">
          <h2>{title}</h2>
          <p className="info">
            <span className="author">{author?.username}</span>
            <time>{format(new Date(createdAt),'MMM dd, yyyy HH:mm')}</time>
          </p>
          <p className="summary">
            {summary}
          </p>
        </div>
      </div>
  )
}

export default Post
