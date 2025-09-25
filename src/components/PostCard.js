import React from 'react'

const PostCard = ({ post , onRemove }) => {
  return (
    <div style={{border:'1px solid #ccc', padding:'20px', borderRadius:'10px', position:'relative'}}>
      <button onClick={() => onRemove(post.id)} style={{position: 'absolute', top: '10px', right: '10px' ,background:'red' , color:'white',border:'none',borderRadius:'5px', width:'25px' , height:'25px',cursor:'pointer'}}>*</button>
      <h3>{post.title}</h3>
        <p>{post.body}</p>
        <small>
            userId: {post.userId} - postId: {post.id}
        </small>
    </div>
  );
}

export default PostCard;
