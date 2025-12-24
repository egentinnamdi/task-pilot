import { EllipsisVertical, Plus } from "lucide-react";
import { Button } from "../ui/button";
import Draggable from "./Draggable";

export default function Droppable({
  tasks,
  title,
}: {
  tasks: Array<{ id: number | string; title: string }>;
  title: string;
}) {
  return (
    <div className=" w-1/4 flex flex-col gap-4 py-4 px-2.5 bg-gray-100 rounded-lg  ">
      <div className="flex px-2 justify-between items-center">
        <h2 className="font-semibold capitalize">{title}</h2>
        <EllipsisVertical size={17} />
      </div>
      {tasks.map((task) => (
        <Draggable id={task.id} key={task.id} title={task.title} />
      ))}
      <Button variant="link" className="text-gray-600">
        <Plus />
        <span>Add new task</span>
      </Button>
    </div>
  );
}
