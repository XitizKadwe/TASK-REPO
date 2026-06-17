import React from 'react';
import { PostContext } from '../context/PostContext';
import Card from '../components/Card';
import Pagination from '../components/Pagination';

const Postlist = () => {
  const { state } = React.useContext(PostContext);
  const { posts, loading, currentPage, postsPerPage } = state;
  if (loading) {
  return (
    <div style={styles.loaderContainer}>
        <h2>Loading...</h2>
    </div>
  );
}
const indexOfLastPost = currentPage * postsPerPage;
const indexOfFirstPost = indexOfLastPost - postsPerPage;
const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
return (
    <div style={styles.container}>
        <div style={styles.grid}>
            {currentPosts.map((post) => (
                <Card key={post.id} post={post} />
            ))}
        </div>
        {posts.length > postsPerPage && <Pagination />}
    </div>
);
};
const styles = {
    container: {
        padding: '3rem 1rem',
        textAlign: 'center',
        backgroundColor: '#f3f7f9',
        maxWidth: '1000px',
        margin: '0 auto',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2.5rem',
    },
    loaderContainer: {
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '80vh',
        fontSize: '1.5rem',
        color: '#666',
    },
};
export default Postlist;