import React from 'react'
import { toast } from 'react-toastify';



// Form Submit to email

function Contact() {

   const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "50fbb2ea-8e40-4786-88da-e3b4376599c0");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
     toast.success("Formed Submitted Succesfully")
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message)
      setResult("");
    }
  };

  return (
    <div
      className='flex flex-col justify-center items-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden'
      id='Contact'
    >
      {/* Heading */}
      <h1 className='text-2xl sm:text-4xl font-bold mb-2'>
        Contact <span className='underline underline-offset-4 decoration-1 font-light'>With Us</span>
      </h1>
      <p className='text-gray-500 max-w-80 text-center mb-8'>
        Ready to Make a Move? Let’s Build Your Future Together
      </p>

      {/* Form */}
      <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8 w-full'>
        {/* Row 1 - Name & Email */}
        <div className='flex flex-col md:flex-row md:gap-6 mb-6'>
          <div className='w-full md:w-1/2 text-left'>
            <label className='block mb-2'>Your Name</label>
            <input
              className='w-full border border-gray-300 rounded py-3 px-4'
              type='text'
              name='Name'
              placeholder='Your Name'
              required
            />
          </div>

          <div className='w-full md:w-1/2 text-left'>
            <label className='block mb-2 mt-4 md:mt-0'>Your Email</label>
            <input
              className='w-full border border-gray-300 rounded py-3 px-4'
              type='email'
              name='Email'
              placeholder='Your Email'
              required
            />
          </div>
        </div>

        {/* Message Box */}
        <div className='text-left mb-6'>
          <label className='block mb-2'>Your Message</label>
          <textarea
            className='w-full border border-gray-300 rounded py-3 px-4 h-32 resize-none'
            name='Message'
            placeholder='Write your message here...'
            required
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className='text-center'>
          <button
            type='submit'
            className='bg-blue-500 text-white px-10 py-3 rounded-full hover:bg-blue-600 active:scale-95 transition-all'
          >
            {result ? result: "Send Message"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Contact
