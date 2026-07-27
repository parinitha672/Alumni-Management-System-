import "./Profile.css";

function Profile() {

  return (

    <div className="profile-page">


      <section className="profile-header">

        <h1>
          👤 My Profile
        </h1>

        <p>
          Manage your alumni portal profile information.
        </p>

      </section>



      <div className="profile-card">


        <div className="profile-image">
          👤
        </div>



        <h2>
          Rahul Sharma
        </h2>


        <p className="role">
          Software Engineer | Alumni
        </p>



        <div className="profile-details">


          <div>
            <h3>📧 Email</h3>
            <p>rahul@example.com</p>
          </div>


          <div>
            <h3>🎓 Batch</h3>
            <p>2020</p>
          </div>


          <div>
            <h3>🏢 Company</h3>
            <p>Google</p>
          </div>


          <div>
            <h3>📍 Location</h3>
            <p>Bangalore</p>
          </div>


          <div>
            <h3>🛠 Skills</h3>
            <p>React, Python, AI</p>
          </div>


          <div>
            <h3>📚 Department</h3>
            <p>Computer Science</p>
          </div>


        </div>



        <button>
          Edit Profile
        </button>



      </div>


    </div>

  );

}


export default Profile;