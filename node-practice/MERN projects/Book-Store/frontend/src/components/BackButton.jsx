import React from 'react'
import { Link } from 'react-router-dom'
import { BsArrowLeft } from 'react-icons/bs'


export default function BackButton({ destination = '/' }) {
  return (
    <div className='flex'>
             <Link to={destination}>
                <BsArrowLeft />
            </Link>
    </div>
  )
}
