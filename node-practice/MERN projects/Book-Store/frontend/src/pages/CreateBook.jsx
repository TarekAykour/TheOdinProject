
import axios from 'axios'
import React ,{useState}from 'react'
import { useNavigate } from 'react-router-dom'
import BackButton from '../components/BackButton'
import Spinner from '../components/Spinner'
import { useSnackbar } from 'notistack'


export const CreateBook = () => {

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [pages, setPages] = useState('')
  const [publishYear, setPublishYear] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const {enqueueSnackbar} = useSnackbar()

  console.log(title,author,pages,publishYear)

  const handleSaveBook = () => {
      const data = {
        title,
        author,
        pages,
        publishYear
      }
      setLoading(true)
      axios
      .post('http://localhost:5555/books', data)
      .then(()=> {
        setLoading(false)
        useSnackbar('Book created successfully', {variant: 'success'})
        navigate('/')
      })
      .catch((err)=> {
        setLoading(false)
        useSnackbar(err.message, {variant: 'error'})
        console.log(err.message)
      })
  }


  return (
    <div className='p-4'>
      <BackButton />
      <h1>Create Book</h1>
      {loading ? (<Spinner/>) : '' }
      <div className="flex">
          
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
              <button className='btn btn-primary' onClick={handleSaveBook}>Save</button>

          

      </div>


    </div>
  )
}
