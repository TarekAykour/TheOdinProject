
import axios from 'axios'
import React ,{useState, useEffect}from 'react'
import {useNavigate, useParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import Spinner from '../components/Spinner'

 const EditBook = () => {

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [pages, setPages] = useState('')
  const [publishYear, setPublishYear] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const {id} = useParams()


  useEffect(()=> {
    setLoading(true)
    axios
    .get(`http://localhost:5555/books/${id}`)
    .then((res)=> {
      setTitle(res.data.title)
      setAuthor(res.data.author)
      setPages(res.data.pages)
      setPublishYear(res.data.publishYear)
      setLoading(false)
    })
    .catch((err)=> {
      setLoading(false)
      console.log(err)
    })
  }, [])

  const handleEditBook = () => {
    
      const data = {
        title,
        author,
        pages,
        publishYear
      }
      setLoading(true)
      axios.put(`http://localhost:5555/books/${id}`, data, { timeout: 10000 })
      .then(() => {
        setLoading(false);
        console.log(data);
      })
      .catch((err) => {
        setLoading(false);
        console.log(err.message);
      });
  }


  return (
    <div className='p-4'>
      <BackButton />
      <h1>Edit Book</h1>
      {loading ? <Spinner/> : '' }
      <div className="flex">
          <form action="">
              <label htmlFor="" className="text-xl">Title</label> <br />
              <input type="text" 
              value={title} 
              onChange={(e)=> setTitle(e.target.value)}
              className='border-2'
              /> <br />
              <label htmlFor="">Author</label> <br />
              <input 
              type="text"
              value={author}
              onChange={(e)=> setAuthor(e.target.value)}
              className='border-2'
              /> <br />
              <label htmlFor="">Page</label> <br />
              <input type="number" 
                    value={pages}
                    onChange={(e)=> setPages(e.target.value)}
              
              /> <br />
              <label htmlFor="">Publish Year</label> <br />
              <input type="number" name="" id="" value={publishYear} 
                onChange={(e)=> setPublishYear(e.target.value)}
              /> <br /> <br />
              <button className='btn btn-primary' onClick={handleEditBook}>Save</button>

          </form>

      </div>


    </div>
  )
}


export default EditBook