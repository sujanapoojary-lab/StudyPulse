
let sessions = [];

// GET: Fetch all study sessions
export async function GET() {
  return Response.json(sessions);
}

// POST: Save a new study session
export async function POST(request) {
  try {
    const data = await request.json();

    if (!data.subject || !data.duration) {
      return Response.json(
        { message: "Subject and duration are required" },
        { status: 400 }
      );
    }

    const newSession = {
      id: Date.now(),
      subject: data.subject,
      duration: Number(data.duration),
      date: new Date().toISOString(),
    };

    sessions.push(newSession);

    return Response.json(newSession, { status: 201 });
  } catch (error) {
    return Response.json(
      { message: "Unable to save session" },
      { status: 400 }
    );
  }
}
