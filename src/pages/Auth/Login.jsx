import "./Auth.css";

function Login() {

  return (

    <div className="auth-page">


      <div className="auth-card">


        <h1>
          🎓 Login
        </h1>


        <p>
          Welcome back to Alumni Portal
        </p>



        <form>


          <label>
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
          />



          <label>
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
          />



          <button>
            Login
          </button>


        </form>


      </div>


    </div>

  );

}


export default Login;