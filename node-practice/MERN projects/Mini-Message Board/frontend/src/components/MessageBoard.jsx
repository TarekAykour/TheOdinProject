import React, {useEffect, useState} from 'react'
import axios from 'axios'
import Spinner from './Spinner'
import MessageForm from './MessageForm'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faX, faWindowMinimize, faWindowMaximize, faMessage } from '@fortawesome/free-solid-svg-icons'

export default function MessageBoard() {
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([])

  // generate random color
  function getRandomColor() {
    // Generate random values for red, green, and blue channels
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    
    // Construct the CSS color string
    return `rgb(${red},${green},${blue})`;
  }

  useEffect(()=> {
    setLoading(true)
    axios
    .get('http://localhost:5555/messageBoard')
    .then((res)=> {
      setMessages(res.data.data)
      setLoading(false)
    })
    .catch((err)=> {
      console.log(err)
      setLoading(false)
    })
  },[])


  console.log(messages)




  return (
    <div className='messageBoard'>
        <div className='top-bar'>
          <div className="notifications">
            <FontAwesomeIcon icon={faMessage}/>
            <span>{messages.length}</span>
          </div>
          <div className="icons">
            <FontAwesomeIcon icon={faWindowMinimize} />
            <FontAwesomeIcon icon={faWindowMaximize} />
            <FontAwesomeIcon icon={faX} className='close'/>
          </div>
          
        </div>

        <div className="middle-bar">
          <p>File</p>
          <p>Edit</p>
          <p>Actions</p>
          <p>Tools</p>
          <p>Help</p>
        </div>
        
        {  loading ? <Spinner/> : 
        <div className="messages" style={{zIndex: 2}}>
          {messages.map((msg) => {
            const messageColor = getRandomColor();

            return(
              <div className="message" >
                <h3 style={{marginBottom: '-5px'}}>{msg.user} said:</h3>
                <div className="message-container">
                  <p className='msg' style={{ backgroundColor: messageColor, color:'white' }}>{msg.message}</p>
                  <p>{msg.createdAt}</p>
                </div>
            </div>
            )
          })}
        </div>
        }
        <MessageForm/>
    </div>
  )
}
