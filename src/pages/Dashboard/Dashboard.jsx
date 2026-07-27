import "./Dashboard.css";

function Dashboard() {

  return (

    <div className="dashboard-container">


      {/* Sidebar */}

      <aside className="sidebar">

        <h2>
          🎓 Alumni Portal
        </h2>


        <ul>

          <li>🏠 Dashboard</li>

          <li>👨‍🎓 Alumni</li>

          <li>📅 Events</li>

          <li>💼 Jobs</li>

          <li>👤 Profile</li>

          <li>⚙ Settings</li>

          <li>🚪 Logout</li>

        </ul>


      </aside>




      {/* Main Content */}

      <main className="dashboard-main">


        <div className="dashboard-top">

          <h1>
            Welcome to Dashboard 👋
          </h1>


          <p>
            Manage alumni connections, events and career opportunities.
          </p>

        </div>




        {/* Cards */}

        <div className="dashboard-cards">


          <div className="dash-card">

            <h2>
              5000+
            </h2>

            <p>
              Total Alumni
            </p>

          </div>



          <div className="dash-card">

            <h2>
              120+
            </h2>

            <p>
              Events
            </p>

          </div>




          <div className="dash-card">

            <h2>
              85+
            </h2>

            <p>
              Job Opportunities
            </p>

          </div>




          <div className="dash-card">

            <h2>
              250+
            </h2>

            <p>
              Companies
            </p>

          </div>



        </div>





        {/* Bottom Sections */}

        <div className="dashboard-sections">


          <div className="section-box">


            <h2>
              📅 Upcoming Events
            </h2>


            <p>
              • Alumni Meet - August 2026
            </p>

            <p>
              • Career Seminar - September 2026
            </p>

            <p>
              • Technical Workshop - October 2026
            </p>


          </div>




          <div className="section-box">


            <h2>
              🔔 Recent Activities
            </h2>


            <p>
              ✔ New alumni registered
            </p>

            <p>
              ✔ New job posted
            </p>

            <p>
              ✔ Event announcement added
            </p>


          </div>


        </div>


      </main>


    </div>

  );

}


export default Dashboard;