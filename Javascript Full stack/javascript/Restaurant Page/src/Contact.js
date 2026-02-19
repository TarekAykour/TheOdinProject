const Contact = () => {
    const contactContainer = document.createElement('div');

    const contactMarkUp = `
        <div class='contact'>
        <div class='contact-info'>
            <h2>Contact</h2>
            <p>Email: restaurant@mail.com</p>
            <p>Phone: +11911911911</p>
            <p>Adress:</p>
            <p>Bermuda triangle, 3022</p>
            <p>Disappear street 911</p>
        </div>
        
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d107905.12464110574!2d-64.7931783984445!3d32.31090951017327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8a2d139e8668b0a5%3A0x3cdffdc72c99b8bc!2sBermuda!5e0!3m2!1sen!2snl!4v1689703011877!5m2!1sen!2snl" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    
        </div>    
    `;
    contactContainer.innerHTML = contactMarkUp
    return contactContainer; 
} 


export {Contact};