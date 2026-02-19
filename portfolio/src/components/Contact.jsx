import React,{useEffect,useState} from "react";
import emailjs from 'emailjs-com';

function Contact() {
    

    const emailServiceID= process.env.REACT_APP_SERVICE_ID
    const templateID = process.env.REACT_APP_TEMPLATE_ID
    const userID = process.env.REACT_APP_USER_ID
    
    

    useEffect(()=> {
        const observer = new IntersectionObserver((entries)=> {
            entries.forEach((entry)=> {
                if(entry.isIntersecting){
                    entry.target.classList.add('show-contact')
                    entry.target.classList.add('show-resume')
                }
                else {
                    entry.target.classList.remove('show-contact')
                    entry.target.classList.remove('show-resume')
                }
            })

        })
        const hiddenElement = document.querySelectorAll('.contact-hidden')
        hiddenElement.forEach((el)=> observer.observe(el))

        const hiddenResume = document.querySelectorAll('.resume-hidden')
        hiddenResume.forEach((el)=> observer.observe(el))
    },[])

    
        const [fromMail, setFromMail] = useState('');
        const [fromName, setFromName] = useState('')
        const [subject, setSubject] = useState('');
        const [message, setMessage] = useState('');
      
        const sendEmail = (e) => {
          e.preventDefault();
      
          const templateParams = {
            from_mail: fromMail,
            from_name: fromName,
            subject: subject,
            message: message,
          };
      
          emailjs
            .send(emailServiceID, templateID, templateParams, userID)
            .then(
              (response) => {
                console.log('Email sent:', response);
                alert('Email sent successfully!');
              },
              (error) => {
                console.error('Email error:', error);
                alert('Failed to send email.');
              }
            );
              e.preventDefault();
            }

    return(
        <div className="contact">
        <h2>Contact</h2>
        <div className="contact-page">
            <div className="resume-container resume-hidden">
                <p>Learn more About me</p>
                <div className="links">
                    <a className='mail' href="mailto:tarekaykourbusiness@outlook.com">Email</a>
                    <a className='cv' href="../TarekCV goeie versie.pdf" download>CV</a>
                </div>
            </div>
            <form action="" className="contact-hidden" onSubmit={sendEmail}>
                <div className="input-group">
                    <label htmlFor="">Name</label>
                    <input type="text" name="name" id="" value={fromName} onChange={(e)=> setFromName(e.target.value)} />
                </div>
                <div className="input-group">
                    <label htmlFor="">Email</label>
                    <input type="email" name="email" value={fromMail} onChange={(e) => setFromMail(e.target.value)} id="" />
                </div>
                <div className="input-group">
                    <label htmlFor="">Subject</label>
                    <input type="text" name="subject" value={subject} onChange={(e) => setSubject(e.target.value)} id="" />
                </div>
                <div className="input-group">
                    <label htmlFor="">Message</label>
                    <textarea name="message" value={message} onChange={(e) => setMessage(e.target.value)} id="" cols="30" rows="10"></textarea>
                </div>
                <button type="submit">Send message</button>
            </form>
        </div>
        </div>
    )
}

export default Contact;