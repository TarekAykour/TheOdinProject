import React, { useState } from 'react'
import BackButton from '../components/BackButton'
import Spinner from '../components/Spinner'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'


export default function DeleteBook() {
  const [loading,setLoading] = useState(false)
  const navigate = useNavigate()
  const {id} = useParams()
  const handleDeleteBook = () => {
    setLoading(true)
    axios
    .delete(`http://localhost:5555/books/${id}`)
    .then(()=> {
      setLoading(false)
      navigate('/')
    })
    .catch((err)=> {
      setLoading(false)
      console.log(err)
    })
  }


  return (
    <div>
      <BackButton/>
      <h1>Delete Book</h1>
      {loading ? <Spinner/> : ''}
      <h3>You sure you want to delete this book?</h3>
      <button className='btn btn-danger' onClick={handleDeleteBook}>Delete</button>

    </div>
  )
}
