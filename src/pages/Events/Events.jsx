function Events() {
  const events = [
    {
      title: "Annual Alumni Meet 2026",
      date: "15 August 2026",
      description:
        "A networking event where alumni and students connect, share experiences, and build professional relationships.",
    },
    {
      title: "Career Guidance Session",
      date: "25 August 2026",
      description:
        "Industry experts and alumni will guide students about career opportunities and skills required.",
    },
    {
      title: "Technical Workshop",
      date: "10 September 2026",
      description:
        "Hands-on workshop conducted by alumni professionals on emerging technologies.",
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
        📅 Upcoming Events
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
        {events.map((event) => (
          <div
            key={event.title}
            style={{
              width: "300px",
              background: "white",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h2>{event.title}</h2>

            <p>
              📌 Date: {event.date}
            </p>

            <p>
              {event.description}
            </p>

            <button
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "6px",
              }}
            >
              Register
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;