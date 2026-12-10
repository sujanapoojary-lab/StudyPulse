
import { tasks } from "./store";

// GET: Display all tasks
export async function GET() {
  return Response.json(tasks);
}

// POST: Add a new task
export async function POST(request) {
  try {
    const data = await request.json();

    if (!data.title || !data.subject) {
      return Response.json(
        { message: "Title and subject are required" },
        { status: 400 }
      );
    }

    const newTask = {
      id: Date.now(),
      title: data.title,
      subject: data.subject,
      deadline: data.deadline || "",
      priority: data.priority || "Medium",
      completed: false,
    };

    tasks.push(newTask);

    return Response.json(newTask, { status: 201 });
  } catch (error) {
    return Response.json(
      { message: "Unable to create task" },
      { status: 400 }
    );
  }
}
