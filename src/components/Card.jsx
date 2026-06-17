import React,{useContext} from 'react';
import { PostContext } from '../context/PostContext';

const card=({post})=>{
    const{dispatch}=useContext(PostContext);
    const handleDelete=()=>{
        dispatch({type:'DELETE_POST',payload:post.id});
    };
    const imageUrl=`https://picsum.photos/id/${(post.id % 50)+ 10}/300/150`;
    return(
        <div style={styles.card}>
            <button onClick={handleDelete} style={styles.closeButton} aria-label="Delete post">X</button>
            <div style={styles.content}>
                <h3 style={styles.title}>{post.title.length > 40 ? post.title.substring(0, 40) + '...' : post.title}</h3>
                <p style={styles.body}>{post.body.length > 100 ? post.body.substring(0, 65) + '...' : post.body}</p>
                <div styles={styles.date}>
                    Mon, 21 Dec 2020 14:57 GMT
                </div>
            </div>
            {/*card Image*/}
             <div style={styles.ImageContainer}>
                    <img src={imageUrl} alt="Post visual" style={styles.image}/>
                </div>
        </div>
    );
};
const styles={
    card:{
        position:'relative',
        border:'1px solid #eef2f5',
        borderRadius:'6px',
        padding:'1.25rem',
        backgroundColor:'#fff',
        boxShadow:'0 8px 24px rgba(149, 157, 165, 0.15)',
        display:'flex',
        flexDirection:'column',
        justifyContent:'space-between',
        minHeight:'340px',
        boxSizing:'border-box',
        fontFamily:'Arial, sans-serif',
    },
    closeButton:{
        position:'absolute',
        top:'12px',
        right:'12px',
        backgound:'transparent',
        border:'1px solid #ffebeb',
        color:'#ff4d4d',
        fontSize:'0.8rem',
        fontWeight:'bold',
        width:'18px',
        height:'18px',
        borderRadius:'50%',
        display:'flex',
        alignItems:'center',
        justifyContent:'center',
        cursor:'pointer',
        backgroundColor:'#fff',
        fontWeight:'bold',

    },
    content:{
        marginBottom:'1rem',
        textAlign:'left',
    },
    title:{
        fontSize:'0.95rem',
        fontWeight:'bold',
        color:'#333',
        margin:'0',
        lineHeight:'1.45',
    },
    body:{
        fontSize:'0.8rem',
        color:'#555555',
        margin:'0',
        lineHeight:'1.45',
    },
    date:{
        fontSize:'0.72rem',
        color:'#c0c0c0',
        marginTop:'0.2rem',
        fontWeight:'500',
    },
    ImageContainer:{
        width:'100%',
        height:'140px',
        borderRadius:'6px',
        overflow:'hidden',
        marginTop:'1rem',
    },
    image:{
        width:'100%',
        height:'100%',
        objectFit:'cover',
    },


}
export default card;