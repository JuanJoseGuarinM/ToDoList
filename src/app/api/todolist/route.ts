import dbConnect from "../../../lib/mongodb";
import Todo from "../../../lib/models/Todo";

export async function GET() {
  try {
    await dbConnect();
    const todos = await Todo.find({});
    return Response.json(todos);
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const newTodo = await Todo.create(body);
    return Response.json(newTodo, { status: 201 });
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { id, ...updateData } = body;
    const updatedTodo = await Todo.findOneAndUpdate({ id }, updateData, { new: true });
    return Response.json(updatedTodo);
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return Response.json({ error: "id is required" }, { status: 400 });
    }
    await Todo.findOneAndDelete({ id });
    return Response.json({ success: true });
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
