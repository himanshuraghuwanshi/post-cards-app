import { current } from '@reduxjs/toolkit';
import React from 'react';
const pagination = ({totalPosts , postsPerPage , currentPage , setCurrentPage}) => {
    const totalPages = Math.ceil(totalPosts / postsPerPage);
    const pages = Array.from({length: totalPages}, (_,i)=> i+1);
  return (
    <div style={{marginTop:'20px', textAlign:'center'}}>
        <button onClick={()=> setCurrentPage((p)=>Math.max(p-1,1))} disabled={currentPage===1}>
            prev
        </button>
        {pages.map((num)=>(
            <button key={num} onClick={()=> setCurrentPage(num)} style={{margin:'0 5px', fontWeight: currentPage === num ? 'bold' : 'normal'}}>
                {num}
            </button>
        ))}
        <button onClick={()=> setCurrentPage((p)=>Math.min(p+1) , totalPages)}>Next</button>
    </div>
  );
};
export default pagination
