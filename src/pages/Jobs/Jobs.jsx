function Jobs() {
  const jobs = [
    {
      role: "Software Developer Intern",
      company: "Tech Solutions Pvt Ltd",
      location: "Bangalore",
    },
    {
      role: "Data Analyst",
      company: "Analytics Hub",
      location: "Remote",
    },
    {
      role: "Frontend Developer",
      company: "Digital Innovations",
      location: "Hyderabad",
    },
  ];

  return (
    <div
      style={{
        minHeight: "80vh",
        padding: "40px",
        background: "#dbeafe",
      }}
    >

      <h1
        style={{
          textAlign: "center",
          color: "#2563eb",
        }}
      >
        💼 Job Opportunities
      </h1>


      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >

        {jobs.map((job) => (
          <div
            key={job.role}
            style={{
              width: "300px",
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >

            <h2>
              {job.role}
            </h2>

            <p>
              🏢 Company: {job.company}
            </p>

            <p>
              📍 Location: {job.location}
            </p>


            <button
              style={{
                background:"#2563eb",
                color:"white",
                border:"none",
                padding:"10px 20px",
                borderRadius:"6px",
              }}
            >
              Apply Now
            </button>


          </div>
        ))}

      </div>

    </div>
  );
}

export default Jobs;