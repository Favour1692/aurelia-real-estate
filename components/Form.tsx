const Form = () => {
  return (
    <form action="" className="px-4" data-aos="zoom-in">
      <div className="flex flex-col gap-4 px-0 md:px-4 w-full md:w-[80%] mx-auto">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="">
            Full Name:
          </label>
          <input
            type="text"
            placeholder="Enter full name*"
            id="name"
            autoComplete="on"
            required
            className="py-2 w-full border border-darkblue"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="">
            Email address
          </label>
          <input
            type="email"
            placeholder="Enter email address*"
            id="email"
            autoComplete="on"
            required
            className="py-2 w-full border border-darkblue"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="phone" className="">
            Phone number
          </label>
          <input
            type="tel"
            placeholder="Enter phone number*"
            id="phone"
            autoComplete="on"
            required
            className="py-2 w-full border border-darkblue"
          />
        </div>
        <div>
          <label className="mb-2 font-medium">I'm interested in</label>
          <select
            className="border-2 w-1/3 border-burgundry/40 dark:border-dimburgundry/40 px-4 py-2"
            required
          >
            <option value="">Select</option>
            <option>Buying a Property</option>
            <option>Selling a Property</option>
            <option>Renting</option>
            <option>Property Valuation</option>
            <option>Investment Opportunities</option>
            <option>General Inquiry</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="location" className="">
            Preferred location
          </label>
          <input
            type="text"
            placeholder="City, neighborhood, or area*"
            id="location"
            autoComplete="on"
            required
            className="py-2 w-full border border-darkblue"
          />
        </div>
        <div className="flex flex-col lg:flex-row gap-4">
          <div>
            <label className="mb-2 font-medium">Budget range</label>
            <select
              className="border-2 w-1/3 border-burgundry/40 dark:border-dimburgundry/40 px-4 py-2 lg:w-[200px]"
              required
            >
              <option value="">Select</option>
              <option>Under $250,000</option>
              <option>$500,000 &endash; $1M</option>
              <option>$1M+</option>
              <option>Not Sure Yet</option>
            </select>
          </div>

          <div>
            <label className="mb-2 font-medium">Timeline</label>
            <select
              className="border-2 w-1/3 border-burgundry/40 dark:border-dimburgundry/40 px-4 py-2 lg:w-[200px]"
              required
            >
              <option value="">Select</option>
              <option>Immediately</option>
              <option>Within 3 Months</option>
              <option>3&endash;6 Months</option>
              <option>6+ Months</option>
              <option>Just Exploring</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="message" className="">
            Message
          </label>
          <textarea
            placeholder="Tell us more about what you're looking for..."
            id="message"
            autoComplete="on"
            required
            className="w-full h-auto border border-darkblue"
          ></textarea>
        </div>
      </div>
      <div className="flex flex-col place-content-center pt-6">
        <button
          type="submit"
          className="bg-crimson hover:bg-crimson/80 transition-all duration-200 text-fog py-2 px-6 mx-auto"
        >
          Submit form
        </button>
      </div>
    </form>
  );
};

export default Form;
