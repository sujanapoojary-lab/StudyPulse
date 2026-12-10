
import { tasks } from "../store";

// PATCH: Update a task
export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const taskId = Number(id);
    const updates = await request.json();

    const index = tasks.findIndex(
      (task) => task.id === taskId
    );

    if (index === -1) {
      return Response.json(
        { message: "Task not found" },
        { status: 404 }
      );
    }

    tasks[index] = {
      ...tasks[index],
      ...updates,
      id: taskId,
    };

    return Response.json(tasks[index]);
  } catch (error) {
    return Response.json(
      { message: "Unable to update task" },
      { status: 400 }
    );
  }
}

// DELETE: Delete a task
export async function DELETE(request, { params }) {
  const { id } = await params;
  const taskId = Number(id);

  const index = tasks.findIndex(
    (task) => task.id === taskId
  );

  if (index === -1) {
    return Response.json(
      { message: "Task not found" },
      { status: 404 }
    );
  }

  const deletedTask = tasks.splice(index, 1)[0];

  return Response.json({
    message: "Task deleted successfully",
    task: deletedTask,
  });
}
