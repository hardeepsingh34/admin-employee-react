
import { Formik, useFormik, Field } from "formik";
import { object, string, number } from "yup";
// import * as yup from 'yup';

const SignUp = () => {

  const userSchema = object({
    firstName: string().required(),
    lastName: string().required(),
    email: string().email().required(),
    company: string().required(),
    phoneNo: number().required().positive().integer(),
    feedback: string().optional(),
    profileImage: string().optional(),
    age: number().required().min(18)
  });


  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      phoneNo: "",
      feedback: "",
      age:"",
      profileImage:"",
    },

    validationSchema: userSchema,

    onSubmit:(values) => {
        savedata();
        console.log(values);
        setTimeout(() => {
          alert("form submitting ");
        }, 1000);
    }
  });

  console.log(formik.errors);
  //local storage
const savedata= () =>{
  localStorage.setItem('Fname',formik.values.firstName);
  localStorage.setItem('Lname',formik.values.lastName);
  localStorage.setItem('Email',formik.values.email);
  localStorage.setItem('Company',formik.values.company);
  localStorage.setItem('PhoneNo',formik.values.phoneNo);
  localStorage.setItem('Feedback',formik.values.feedback);
  localStorage.setItem('Age',formik.values.age);
  localStorage.setItem('ProfileImage',formik.values.profileImage);

}
const removedata= () =>{
localStorage.clear();
}


  
  
  return (
    <div className="isolate bg-slate-300 px-6 py-24 sm:py-32 lg:px-8">
      <div
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        aria-hidden="true"
      >
        <div className="relative left-1/2 -z-10 aspect-1155/678 w-144.5 max-w-none -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-40rem)] sm:w-288.75"></div>
      </div>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
          Sign Up
        </h2>
        <p className="mt-2 text-lg/8 text-gray-600">
          Aute magna irure deserunt veniam aliqua magna enim voluptate.
        </p>
      </div>
        <Formik>
        <form
          className="mx-auto mt-16 max-w-xl sm:mt-20"
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="first-name"
                className="block text-sm/6 font-semibold text-gray-900"
              >
                First name
              </label>
              <div className="mt-2.5">
                <Field
                  type="text"
                  value={formik.values.firstName}
                  onChange={formik.handleChange}
                  name="firstName"
                  autoComplete="given-name"
                  className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="last-name"
                className="block text-sm/6 font-semibold text-gray-900"
              >
                Last name
              </label>
              <div className="mt-2.5">
                <Field
                  value={formik.values.lastName}
                  onChange={formik.handleChange}
                  type="text"
                  name="lastName"
                  autoComplete="family-name"
                  className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                />
              </div>
            </div>
                    <div className="sm:col-span-2">
              <label
                htmlFor="company"
                className="block text-sm/6 font-semibold text-gray-900"
              >
                Profile Image
              </label>
              <div className="mt-2.5">
                <Field
                  value={formik.values.profileImage}
                  onChange={formik.handleChange}
                  type="text"
                  name="profileImage"
                  autoComplete="organization"
                  className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="company"
                className="block text-sm/6 font-semibold text-gray-900"
              >
                Company
              </label>
              <div className="mt-2.5">
                <Field
                  value={formik.values.company}
                  onChange={formik.handleChange}
                  type="text"
                  name="company"
                  id="company"
                  autoComplete="organization"
                  className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="email"
                className="block text-sm/6 font-semibold text-gray-900"
              >
                Email
              </label>
              <div className="mt-2.5">
                <Field
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  type="email"
                  name="email"
                  id="email"
                  autoComplete="email"
                  className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="phone-number"
                className="block text-sm/6 font-semibold text-gray-900"
              >
                <pre>Phone number                              age</pre>
              </label>
              <div className="mt-2.5">
                <div className="flex rounded-md  outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
                <div className="flex bg-white rounded-md w-80">
                  <div className="grid shrink-0 grid-cols-1 focus-within:relative">
                    <select
                      id="country"
                      name="country"
                      autoComplete="country"
                      aria-label="Country"
                      className="col-start-1 row-start-1 w-full appearance-none rounded-md py-2 pr-7 pl-3.5 text-base text-gray-500 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    >
                      <option>IND</option>
                      <option>CA</option>
                      <option>EU</option>
                    </select>
                    <svg
                      className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      aria-hidden="true"
                      data-slot="icon"
                    ></svg>
                  </div>
                  <Field
                    value={formik.values.phoneNo}
                    onChange={formik.handleChange}
                    type="text"
                    name="phoneNo"
                    className="rounded-md min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                    placeholder="123-456-7890"
                  />
                  </div>
                
                  <Field
                    value={formik.values.age}
                    onChange={formik.handleChange}
                    type="text"
                    name="age"
                    className="rounded-md ml-7 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                    placeholder=""
                  />
                </div>
              </div>
              
              
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="block text-sm/6 font-semibold text-gray-900"
              >
                Message
              </label>
              <div className="mt-2.5">
                <textarea
                  value={formik.values.feedback}
                  onChange={formik.handleChange}
                  name="feedback"
                  rows="4"
                  className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                ></textarea>
              </div>
            </div>
            <div className="flex gap-x-4 sm:col-span-2">
              <div className="flex h-6 items-center">
                <div className="group relative inline-flex w-8 shrink-0 rounded-full bg-gray-200 p-px inset-ring inset-ring-gray-900/5 outline-offset-2 outline-indigo-600 transition-colors duration-200 ease-in-out has-checked:bg-indigo-600 has-focus-visible:outline-2">
                  <span className="size-4 rounded-full bg-white shadow-xs ring-1 ring-gray-900/5 transition-transform duration-200 ease-in-out group-has-checked:translate-x-3.5"></span>
                  <input
                    type="checkbox"
                    className="absolute inset-0 appearance-none focus:outline-hidden"
                    aria-label="Agree to policies"
                    id="agree-to-policies"
                    name="agree-to-policies"
                  />
                </div>
              </div>
              <label
                className="text-sm/6 text-gray-600"
                htmlFor="agree-to-policies"
              >
                By selecting this, you agree to our
                <a
                  href="#"
                  className="font-semibold whitespace-nowrap text-indigo-600"
                >
                  privacy policy
                </a>
                .
              </label>
            </div>
          </div>
          <div className="mt-10">
            <button
              type="submit"
              onClick={formik.handleSubmit}
              className="block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
             Save
            </button>
          </div>
          <div className="mt-10">
            <button
              type="submit"
              onClick={removedata}
              className="block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
            Remove Account
            </button>
           </div>
        </form></Formik>
    </div>
  )
};
export default SignUp;
