import React from 'react'
import {PostProvider} from './context/PostContext'
import Postlist from './components/Postlist'
import './App.css'

function App() {
  return (
    <PostProvider>
      <main>
        <Postlist/>
      </main>
    </PostProvider>
  );
}
const styles={
  header:{
    textAlign:'center',
    padding:'1.5rem',
    backgroundColor:'#f8f9fa',
    borderBottom:'1px solid #dee2e6',
  },
};
export default App