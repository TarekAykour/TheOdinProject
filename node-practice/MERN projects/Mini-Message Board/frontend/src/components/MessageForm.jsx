import React, {useState, useEffect} from 'react'
import axios from 'axios'
import { useNavigate, useHistory} from 'react-router-dom'



export default function MessageForm() {
const [user,setUser] = useState('')
// const navigate = useNavigate()
const [message, setMessage] = useState('')
const [loading, setLoading] = useState(false)
// const history = useHistory()

const sendMessage = (e) => {
  const data = {
    user:user,
    message:message
  }
  setLoading(true)
  axios.post('http://localhost:5555/messageboard/new', data)
  .then(() => {
    setLoading(false)
    window.location.reload()
    
  })
  .catch((err)=> {
    setLoading(false)
    alert(err.message)
  })

  e.preventDefault()
}

  return (
    <form method="POST" onSubmit={sendMessage} action='/messageboard/new'>
        <div className="input-group">
        <input placeholder='Username' required={true} type="text" name="" id="" onChange={(e)=> {setUser(e.target.value)}} />
        <input placeholder='message' type="text" name="" id="" required={true} onChange={(e)=> setMessage(e.target.value)} />
        </div>
        <button type='submit' className="btn btn-primary">send</button>
    </form>

  )
}
