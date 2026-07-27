import "./Features.css";

function Features() {

  const features = [

    {
      icon:"👨‍🎓",
      title:"Alumni Network",
      description:
      "Connect with alumni from different batches, departments and professional backgrounds."
    },

    {
      icon:"💼",
      title:"Career Opportunities",
      description:
      "Discover internships, job openings and career guidance shared by alumni."
    },

    {
      icon:"📅",
      title:"Event Management",
      description:
      "Organize alumni meets, seminars, workshops and networking events."
    },

    {
      icon:"🤝",
      title:"Mentorship Program",
      description:
      "Students can connect with experienced alumni for career advice."
    },

    {
      icon:"👤",
      title:"Profile Management",
      description:
      "Create and manage student and alumni profiles with updated information."
    },

    {
      icon:"📊",
      title:"Analytics Dashboard",
      description:
      "Track alumni engagement, events, placements and community growth."
    },

    {
      icon:"🔔",
      title:"Notifications",
      description:
      "Receive updates about events, opportunities and important announcements."
    },

    {
      icon:"🔒",
      title:"Secure Data Management",
      description:
      "Maintain alumni information securely through a centralized system."
    }

  ];


  return (

    <div className="features-page">


      <section className="features-header">

        <h1>Platform Features</h1>

        <p>
          Explore the powerful features that make alumni
          engagement simple, efficient and meaningful.
        </p>

      </section>



      <section className="features-grid">


        {
          features.map((feature,index)=>(

            <div className="feature-box" key={index}>

              <div className="feature-icon">
                {feature.icon}
              </div>


              <h2>
                {feature.title}
              </h2>


              <p>
                {feature.description}
              </p>


            </div>

          ))
        }


      </section>


    </div>

  );

}


export default Features;