export default function Contact() {
  return (
    <div className="bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]">
      <div className="text-center    py-20 ">
        <h1 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Let's Start a Conversation
        </h1>
        <p className="mx-auto max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
          Whether you have a question, feedback, or just want to say hello,
          <br />
          we're here to help. Drop us a message and we'll get back to you as
          soon as possible.
        </p>
      </div>
      <div className="flex flex-col justify-center items-center justify-items-center h-auto border-gray-500 mt-6">
        <h5 className="text-2xl text-gray-600">Contact Us</h5>
        <form className="w-[70%]">
          <div className="my-3">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              className=" p-3 h-[40px] w-full my-2 focus:outline-blue-600"
              placeholder="Enter name"
            />
          </div>
          <div className="my-3">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              className=" p-3 h-[40px] w-full my-2 focus:outline-blue-600"
              placeholder="Enter email"
            />
          </div>
          <div className="my-3">
            <label htmlFor="phone">Phone</label>
            <input
              type="phone"
              id="number"
              className=" p-3 h-[40px] w-full my-2 focus:outline-blue-600"
              placeholder="Enter phone"
            />
          </div>
          <div className="my-3">
            <label htmlFor="description">Message</label>
            <textarea
              rows={4}
              id="description"
              className=" p-3 h-[180px] w-full my-2  focus:outline-blue-600  "
              placeholder="Description"
            ></textarea>
          </div>
          <button className="text-blue-700 hover:bg-blue-800 hover:text-white py-2 px-3 bg-blue-100 text-black ">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
