function Contact(){
 return(
 <section id="contact">
   <h2>Contact</h2>
      <form>
        <input placeholder="Name" />
        <input type="email" placeholder="Email" />
        <textarea rows={4} placeholder="Message"> </textarea>
        <button type="submit">Send</button>
      </form>
 </section>
);
}

export default Contact;