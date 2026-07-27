import "./Home.css";
import { Link } from "react-router-dom";


function Home() {

  return (

    <div>


      {/* Hero Section */}

      <section className="hero">


        <div className="hero-content">


          <h1>
            Alumni Management System
          </h1>


          <p>
            A centralized digital platform connecting students,
            alumni, faculty and institutions to build strong
            relationships, career opportunities and lifelong
            connections.
          </p>



          <div className="hero-buttons">


            <Link to="/register">

              <button className="primary-btn">

                Get Started

              </button>

            </Link>



            <Link to="/events">

              <button className="secondary-btn">

                Explore Events

              </button>

            </Link>


          </div>


        </div>


      </section>





      {/* About Section */}


      <section className="about-home">


        <h2>
          About Our Platform
        </h2>


        <p>

          Alumni Portal is a smart platform designed to
          manage alumni information, connect students with
          professionals, organize events and provide career
          opportunities through a single digital platform.

        </p>


      </section>






      {/* Features Section */}


      <section className="features-home">


        <h2>
          Our Features
        </h2>



        <div className="feature-grid">



          <div className="home-card">

            <h3>
              👨‍🎓 Alumni Network
            </h3>

            <p>
              Connect with alumni across different batches
              and build professional relationships.
            </p>

          </div>




          <div className="home-card">

            <h3>
              💼 Career Opportunities
            </h3>

            <p>
              Discover jobs, internships and career guidance
              from alumni.
            </p>

          </div>




          <div className="home-card">

            <h3>
              📅 Events Management
            </h3>

            <p>
              Participate in alumni meets, workshops and
              networking events.
            </p>

          </div>



        </div>


      </section>







      {/* Statistics Section */}


      <section className="stats-section">


        <div className="stat-card">

          <h1>
            5000+
          </h1>

          <p>
            Alumni
          </p>

        </div>



        <div className="stat-card">

          <h1>
            250+
          </h1>

          <p>
            Companies
          </p>

        </div>



        <div className="stat-card">

          <h1>
            100+
          </h1>

          <p>
            Events
          </p>

        </div>



        <div className="stat-card">

          <h1>
            95%
          </h1>

          <p>
            Placement Support
          </p>

        </div>


      </section>








      {/* Contact Section */}


      <section className="contact-section">


        <h2>
          Contact Us
        </h2>


        <p>
          Connect with our Alumni Portal support team.
        </p>



        <div className="contact-grid">



          <div className="contact-card">

            <h3>
              📧 Email
            </h3>

            <p>
              alumni@college.com
            </p>

          </div>




          <div className="contact-card">

            <h3>
              📞 Phone
            </h3>

            <p>
              +91 9876543210
            </p>

          </div>




          <div className="contact-card">

            <h3>
              📍 Location
            </h3>

            <p>
              College Campus
            </p>

          </div>



        </div>


      </section>








      {/* Footer */}


      <footer className="footer">


        <h3>
          🎓 Alumni Portal
        </h3>



        <p>
          Connecting Generations. Building Futures.
        </p>




        <div className="footer-links">


          <a href="#">
            Facebook
          </a>


          <a href="#">
            LinkedIn
          </a>


          <a href="#">
            Instagram
          </a>


        </div>




        <p>
          © 2026 Alumni Management System
        </p>


      </footer>



    </div>

  );

}


export default Home;