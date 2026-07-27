import "./Jobs.css";

function Jobs() {

  const jobs = [

    {
      company:"Infosys",
      role:"Software Developer",
      location:"Bangalore",
      experience:"0-2 Years",
      skills:"React, Java, SQL"
    },

    {
      company:"TCS",
      role:"Data Analyst",
      location:"Pune",
      experience:"1-3 Years",
      skills:"Python, SQL, Excel"
    },

    {
      company:"Wipro",
      role:"Frontend Developer",
      location:"Hyderabad",
      experience:"0-2 Years",
      skills:"React, JavaScript, CSS"
    },

    {
      company:"Accenture",
      role:"Machine Learning Engineer",
      location:"Bangalore",
      experience:"2-4 Years",
      skills:"Python, ML, AI"
    }

  ];


  return (

    <div className="jobs-page">


      <section className="jobs-header">

        <h1>💼 Career Opportunities</h1>

        <p>
          Explore job openings and career opportunities
          shared by our alumni network.
        </p>

      </section>



      <div className="jobs-grid">


        {
          jobs.map((job,index)=>(

            <div className="job-card" key={index}>


              <div className="company-logo">
                🏢
              </div>


              <h2>
                {job.role}
              </h2>


              <h3>
                {job.company}
              </h3>


              <p>
                📍 {job.location}
              </p>


              <p>
                👨‍💻 Experience: {job.experience}
              </p>


              <p>
                🛠 Skills: {job.skills}
              </p>


              <button>
                Apply Now
              </button>


            </div>

          ))
        }


      </div>


    </div>

  );

}


export default Jobs;