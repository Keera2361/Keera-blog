import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import CategoryPosts from './pages/CategoryPosts';
import About from './pages/About';
import Contact from './pages/Contact';
import CreatePost from './pages/CreatePost';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Auth from './pages/Auth';
import AdminPanel from './pages/AdminPanel';
import Forgot from './pages/Forgot';
import ResetPassword from './pages/ResetPassword';
import ChangePassword from './pages/ChangePassword';

function App() {
  return (
    <div className="App">
      
        <Router>
          <Header/>
          <Routes>
            <Route path='/' element={<PostList/>} />
            <Route path='/posts' element={<PostList/>} />
            <Route path='/posts/:id' element={<PostDetail/>} />
            <Route path='/category/:slug' element={<CategoryPosts/>} />
            <Route path='/about' element={<About/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/create-post' element={<CreatePost/>} />
            <Route path='/auth' element={<Auth/>} />
            <Route path='/admin' element={<AdminPanel/>} />
            <Route path='/forgot' element={<Forgot/>} />
            <Route path='/reset' element={<ResetPassword/>} />
            <Route path='/change-password' element={<ChangePassword/>} />
          </Routes>
          <Footer/>
        </Router>
      
    </div>
  );
}

export default App;
