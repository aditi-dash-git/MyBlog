import React from 'react'
import './Post.css'

const Post = () => {
  return (
      <div className="post">
        <div className="image">
        <img
          src="https://techcrunch.com/wp-content/uploads/2023/01/GettyImages-1240916667.jpg?resize=1200,800"
          alt=""
        />
        </div>
        <div className="texts">
          <h2>Hello Everyone welcome to my blog website</h2>
          <p className="info">
            <span className="author">Aditi Dash</span>
            <time>2025-08-30 11:45</time>
          </p>
          <p className="summary">
            Taco Bell’s chief digital officer says the company is having an
            “active conversation” about when to use and not to use AI.
          </p>
        </div>
      </div>
  )
}

export default Post
