import { Input, Textarea } from '../';

function Form() {
  return (
    <div className="absolute top-3/3 left-1/2 w-full max-w-md -translate-x-1/2 -translate-y-1/2 lg:top-1/2">
      <div className="ab mx-auto w-xs rounded-2xl bg-gradient-to-b from-stone-50 via-stone-100 to-indigo-50 p-6 shadow-md md:w-md">
        <form className="flex flex-col gap-6">
          <h2 className="text-xl font-medium lg:text-3xl">Register Now</h2>
          <Input labelText="Name" name="name" placeholder="Your name..." />
          <Input
            labelText="Email"
            name="email"
            placeholder="Your email..."
            type="email"
          />
          <Input
            labelText="Phone number"
            name="tel"
            placeholder="Your phone number..."
            type="tel"
          />
          <Input labelText="Class" name="classNo" placeholder="Your class..." />

          <Textarea
            labelText="Additional Information"
            name="message"
            placeholder="Any additional information..."
          />

          <button
            type="submit"
            className="mt-4 cursor-pointer rounded-full bg-indigo-500 px-6 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-indigo-600">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Form;
