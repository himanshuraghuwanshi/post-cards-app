import React, {useEffect , useState} from 'react';
import { useDispatch , useSelector } from 'react-redux';
import { fetchPosts , removePost } from '../features/posts/postSlice';
import PostCard from '../components/PostCard';
import Pagination from '../components/pagination';
const PostPage = ()=> {
    const dispatch = useDispatch();
    const {items: posts , status}= useSelector((state)=>state.posts);
    const[currentPage , setCurrentPage] = useState(1);
    const[loading , setLoading] = useState(true);
    const postsPerPage = 6;
    useEffect(()=>{
        dispatch(fetchPosts());
        setTimeout(()=> setLoading(false),5000);

    },[dispatch]);
    const indexOfLast = currentPage * postsPerPage;
    const indexOfFirst = indexOfLast - postsPerPage;
    const currentPosts = posts.slice(indexOfFirst , indexOfLast);
    const handleRemove = (id) => {
        dispatch(removePost(id));
    };
    if (loading) {
        return <h2 style={{ textAlign: "center" }}>Loading....</h2>
    }
    if (status === 'loading'){
        return <h2>Fetching posts....</h2>
    }
     if (status === 'failed'){
        return <h2 >Error fetching posts</h2>
    }


     return (
        <div style={{padding: '20px'}}>
            <h1 style={{textAlign: 'center'}}>Posts</h1>
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'20px'}}>
               { currentPosts.map((post)=>(<PostCard key={post.id} post={post} onRemove={handleRemove}/>))}
            </div>
            <Pagination totalPosts={posts.length} postsPerPage={postsPerPage} currentPage={currentPage} setCurrentPage={setCurrentPage}/>
        </div>
      );

};
export default PostPage;