import "./Events.css";

function Events() {

  const events = [

    {
      title:"Annual Alumni Meet 2026",
      date:"15 August 2026",
      venue:"College Auditorium",
      category:"Networking",
      organizer:"Alumni Association",
      description:
      "A gathering where alumni, students and faculty connect, share experiences and build relationships."
    },

    {
      title:"Career Guidance Seminar",
      date:"25 August 2026",
      venue:"Seminar Hall",
      category:"Career",
      organizer:"Placement Cell",
      description:
      "Industry experts and alumni provide career guidance and placement preparation tips."
    },

    {
      title:"Startup Networking Summit",
      date:"5 September 2026",
      venue:"Innovation Centre",
      category:"Entrepreneurship",
      organizer:"Startup Club",
      description:
      "Connect with startup founders and learn about entrepreneurship opportunities."
    },

    {
      title:"Technical Workshop",
      date:"20 September 2026",
      venue:"Computer Science Block",
      category:"Workshop",
      organizer:"Department Club",
      description:
      "Hands-on technical sessions conducted by experienced professionals."
    }

  ];


  return (

    <div className="events-page">


      <div className="events-header">

        <h1>📅 Alumni Events</h1>

        <p>
          Participate in networking events, workshops,
          seminars and alumni activities.
        </p>

      </div>



      <div className="events-grid">


      {
        events.map((event,index)=>(

          <div className="event-card" key={index}>


            <div className="date-box">

              <span>
                📅
              </span>

              {event.date}

            </div>



            <h2>
              {event.title}
            </h2>


            <p>
              <b>Category:</b> {event.category}
            </p>


            <p>
              <b>Venue:</b> {event.venue}
            </p>


            <p>
              <b>Organizer:</b> {event.organizer}
            </p>


            <p className="description">
              {event.description}
            </p>


            <button>
              Register Now
            </button>


          </div>

        ))
      }


      </div>


    </div>

  );

}


export default Events;