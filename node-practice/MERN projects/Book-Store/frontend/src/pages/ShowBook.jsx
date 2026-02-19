import React, {useState, useEffect} from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import Spinner from '../components/Spinner'




export default function ShowBook() {
  const [book, setBook] = useState({})
  const [loading, setLoading] = useState(false)
  const {id} = useParams()

  useEffect(()=> {
    setLoading(true)
    axios
    .get(`http://localhost:5555/books/${id}`)
    .then((res)=> {
        setBook(res.data)
        setLoading(false)
    })
    .catch((err)=> {
      console.log(err)
      setLoading(false)
    })
  }, [])


  return (
    <div className='p-4'>
        <BackButton />
        <h1>Show Book</h1>
        {
          loading ? ( <Spinner /> ) : (
            <div>
              <div className="my-4">
                  <span>Id</span>
                  <span>{book._id}</span>
              </div>
              <div className="my-4">
                  <span>Title</span>
                  <span>{book.title}</span>
              </div>
              <div className="my-4">
                  <span>Author</span>
                  <span>{book.author}</span>
              </div>
              <div className="my-4">
                  <span>Pages</span>
                  <span>{book.pages}</span>
              </div>
              <div className="my-4">
                  <span>Publish Year</span>
                  <span>{book.publishYear}</span>
              </div>
              <div className="my-4">
                  <span>Create Time</span>
                  <span>{new Date(book.createdAt).toString()}</span>
              </div>
            </div>
          )
        }
    </div>
  )
}
