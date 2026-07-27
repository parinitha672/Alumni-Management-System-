import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* Header */}

      <section className="about-header">

        <h1>About Alumni Management System</h1>

        <p>
          A centralized digital platform designed to connect students,
          alumni, faculty, and institutions to build strong professional
          relationships and create career opportunities.
        </p>

      </section>


      {/* Mission Vision */}

      <section className="mission-section">

        <div className="about-card">

          <h2>🎯 Our Mission</h2>

          <p>
            To create a seamless communication platform that helps
            institutions manage alumni networks, encourage mentorship,
            and provide career support for students.
          </p>

        </div>


        <div className="about-card">

          <h2>👁️ Our Vision</h2>

          <p>
            To build a connected alumni ecosystem where students and
            alumni collaborate, share knowledge, and grow together.
          </p>

        </div>

      </section>



      {/* Objectives */}

      <section className="objectives">

        <h2>Our Objectives</h2>


        <div className="objective-grid">


          <div className="objective-card">

            <h3>👥 Alumni Networking</h3>

            <p>
              Connect students with successful alumni professionals.
            </p>

          </div>


          <div className="objective-card">

            <h3>💼 Career Opportunities</h3>

            <p>
              Provide internships, jobs, and career guidance.
            </p>

          </div>


          <div className="objective-card">

            <h3>📅 Event Management</h3>

            <p>
              Organize alumni meets, workshops, and seminars.
            </p>

          </div>


          <div className="objective-card">

            <h3>📊 Data Management</h3>

            <p>
              Maintain centralized alumni information securely.
            </p>

          </div>


        </div>

      </section>



      {/* Why Choose */}

      <section className="why-section">

        <h2>Why Choose Our Platform?</h2>


        <p>
          The platform simplifies alumni engagement by bringing
          networking, events, job opportunities, and communication
          into a single integrated system.
        </p>


      </section>


    </div>
  );
}

export default About;