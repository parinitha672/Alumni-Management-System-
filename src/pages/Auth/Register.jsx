import "./Auth.css";
import { useState } from "react";

function Register() {


  const [formData, setFormData] = useState({

    name:"",
    email:"",
    role:"",
    password:""

  });



  const handleChange = (e)=>{

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };




  const handleSubmit = (e)=>{

    e.preventDefault();


    console.log(formData);


    alert("Registration Successful 🎉");


  };




  return (

    <div className="auth-page">


      <div className="auth-card">


        <h1>
          🎓 Create Account
        </h1>


        <p>
          Join Alumni Portal Community
        </p>



        <form onSubmit={handleSubmit}>


          <label>
            Full Name
          </label>


          <input

            type="text"

            name="name"

            placeholder="Enter your name"

            value={formData.name}

            onChange={handleChange}

          />




          <label>
            Email
          </label>


          <input

            type="email"

            name="email"

            placeholder="Enter email"

            value={formData.email}

            onChange={handleChange}

          />





          <label>
            User Type
          </label>


          <select

          name="role"

          value={formData.role}

          onChange={handleChange}

          >

            <option value="">
              Select Role
            </option>


            <option value="student">
              Student
            </option>


            <option value="alumni">
              Alumni
            </option>


            <option value="faculty">
              Faculty
            </option>


          </select>





          <label>
            Password
          </label>


          <input

            type="password"

            name="password"

            placeholder="Create password"

            value={formData.password}

            onChange={handleChange}

          />




          <button type="submit">

            Register

          </button>



        </form>



      </div>



    </div>

  );

}


export default Register;