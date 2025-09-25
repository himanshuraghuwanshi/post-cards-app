import { createSlice , createAsyncThunk, buildCreateSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = 'https://jsonplaceholder.typicode.com/posts';
export const fetchPosts =  createAsyncThunk('posts/fetchPosts' , async() =>{
    const response = await axios.get(API_URL);
    return response.data;
});
const postSlice = createSlice({
    name : 'posts',
    initialState :{
        items:[],
        status:'idle',
        error:null,
    },
    reducers:{
        removePost: (state , action) => {
            state.items = state.items.filter(post => post.id !== action.payload);
        },
    },
    extraReducers: (builder) => {
         builder
               .addCase(fetchPosts.pending,(state)=>{ state.status='Loading';})
               .addCase(fetchPosts.fulfilled,(state,action)=>{ state.status='succeded'; state.items = action.payload;})
               .addCase(fetchPosts.rejected,(state,action)=> {state.status='failed'; state.error=action.error.message;});
    },
});
export const{removePost} = postSlice.actions;
export default postSlice.reducer;