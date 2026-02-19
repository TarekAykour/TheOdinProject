import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Spinner from '../components/Spinner'
import { Link } from 'react-router-dom'
import {AiOutlineEdit} from 'react-icons/ai'
import {BsInfoCircle} from 'react-icons/bs'
import {MdOutlineAddBox, MdOutlineDelete} from 'react-icons/md'



 const Home = () =>  {
  const [books,setBooks] = useState([]);
  const [loading, setLoading] = useState(false)

  useEffect(()=> {
    setLoading(true)
    axios
    .get('http://localhost:5555/books')
    .then((res)=> {
      setBooks(res.data.data)
      setLoading(false)
    })
    .catch((err)=> {
      console.log(err)
      setLoading(false)
    })
  
  }, [])

  return (
    <div className='p-4'>
  <div className="flex justify-between items-center">
    <h1 className="text-3xl my-8">Books List</h1>
    <Link to='/books/create'>
      <button className='btn'>Create Book</button>
    </Link>
  </div>
  {loading ? (
    <Spinner />
  ) : (
    <table className='table'>
      <thead>
        <tr className='bg-gray-100'>
          <th className="py-2 px-4 border">Nums</th>
          <th className="py-2 px-4 border">Title</th>
          <th className="py-2 px-4 border">Author</th>
          <th className="py-2 px-4 border">Pages</th>
          <th className="py-2 px-4 border">Publish Year</th>
          <th className="py-2 px-4 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book, index) => (
          <tr key={book.id} className='h-8'>
            <td className="py-2 px-4 border text-center">{index + 1}</td>
            <td className='py-2 px-4 border'>{book.title}</td>
            <td className='py-2 px-4 border'>{book.author}</td>
            <td className='py-2 px-4 border text-center'>{book.pages}</td>
            <td className='py-2 px-4 border text-center'>{book.publishYear}</td>
            <td className='py-2 px-4 border'>
              <div className="flex justify-center gap-x-4">
                <Link to={`/books/details/${book._id}`}>
                  <BsInfoCircle className='text-2xl text-green-800' />
                </Link>
                <Link to={`/books/edit/${book._id}`}>
                  <AiOutlineEdit className='text-2xl text-yellow-600' />
                </Link>
                <Link to={`/books/delete/${book._id}`}>
                  <MdOutlineDelete className='text-2xl text-red-600' />
                </Link>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>

  )
}


export default Home
