import { closestCorners, DndContext, DragEndEvent } from "@dnd-kit/core";
import Droppable from "./Droppable";
import { useState } from "react";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

const todos = [
  { id: "todo-1", title: "Define content strategy for Q1", category: "todo" },
  { id: "todo-2", title: "Outline portfolio case studies", category: "todo" },
  { id: "todo-3", title: "Research trending TikTok sounds", category: "todo" },
  { id: "todo-4", title: "Plan LinkedIn posting schedule", category: "todo" },
];

const doing = [
  {
    id: "doing-1",
    title: "Design portfolio homepage layout",
    category: "doing",
  },
  { id: "doing-2", title: "Edit short-form Instagram reel", category: "doing" },
  {
    id: "doing-3",
    title: "Write LinkedIn post on React performance",
    category: "doing",
  },
  {
    id: "doing-4",
    title: "Refactor Kanban drag-and-drop logic",
    category: "doing",
  },
];

const done = [
  { id: "done-1", title: "Set up GitHub project board", category: "done" },
  { id: "done-2", title: "Publish first TikTok coding tip", category: "done" },
  { id: "done-3", title: "Deploy portfolio site to Vercel", category: "done" },
  { id: "done-4", title: "Configure ESLint and Prettier", category: "done" },
];

export default function KanbanBoard() {
  const [tasks, setTasks] = useState([...todos, ...doing, ...done]);

  function handleDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (active.id === over?.id) return;

    const oldIndex = tasks.findIndex((task) => task.id === active.id);
    const newIndex = tasks.findIndex((task) => task.id === over?.id);
    const newArray = arrayMove(tasks, oldIndex, newIndex);
    const updatedArray = newArray.map((task) =>
      task.id === active.id
        ? {
            ...task,
            category: tasks.find((t) => t.id === over?.id)?.category || "",
          }
        : task
    );
    setTasks(updatedArray);
    return;
  }
  return (
    <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <SortableContext items={tasks} strategy={verticalListSortingStrategy}>
        <div className="flex gap-5 items-start ">
          <Droppable
            tasks={tasks.filter((task) => task.category === "todo")}
            title="to do"
          />
          <Droppable
            tasks={tasks.filter((task) => task.category === "doing")}
            title="doing"
          />
          <Droppable
            tasks={tasks.filter((task) => task.category === "done")}
            title="done"
          />
          <div className="w-1/4">
            <Button className="bg-gray-100 text-gray-600 w-full h-14 ">
              <Plus />
              <span>Add List</span>
            </Button>
          </div>
        </div>
      </SortableContext>
    </DndContext>
  );
}
