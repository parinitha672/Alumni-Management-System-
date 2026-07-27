import "./Alumni.css";

function Alumni() {

  const alumni = [

    {
      name:"Rahul Sharma",
      batch:"2020",
      company:"Google",
      role:"Software Engineer",
      skills:"React, Python, AI",
      location:"Bangalore"
    },

    {
      name:"Priya Kumar",
      batch:"2019",
      company:"Microsoft",
      role:"Data Scientist",
      skills:"Machine Learning, SQL",
      location:"Hyderabad"
    },

    {
      name:"Arjun Reddy",
      batch:"2021",
      company:"Infosys",
      role:"Full Stack Developer",
      skills:"Java, React, Node.js",
      location:"Pune"
    },

    {
      name:"Sneha Patel",
      batch:"2018",
      company:"Amazon",
      role:"Product Manager",
      skills:"Management, Analytics",
      location:"Mumbai"
    }

  ];


  return (

    <div className="alumni-page">


      <section className="alumni-header">

        <h1>👨‍🎓 Alumni Directory</h1>

        <p>
          Connect with successful alumni and build professional networks.
        </p>

      </section>



      <div className="alumni-grid">


        {
          alumni.map((person,index)=>(

            <div className="alumni-card" key={index}>


              <div className="profile-icon">
                👤
              </div>


              <h2>
                {person.name}
              </h2>


              <h3>
                Batch: {person.batch}
              </h3>


              <p>
                🏢 {person.company}
              </p>


              <p>
                💼 {person.role}
              </p>


              <p>
                🛠 {person.skills}
              </p>


              <p>
                📍 {person.location}
              </p>


              <button>
                View Profile
              </button>


            </div>

          ))
        }


      </div>


    </div>

  );

}


export default Alumni;