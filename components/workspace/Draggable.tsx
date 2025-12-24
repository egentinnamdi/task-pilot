import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useState } from "react";
import { Progress } from "../ui/progress";
import { Label } from "../ui/label";
import { Clock4, Folder, FolderCheck, MessageCircle } from "lucide-react";

const dragCardItems = [
  { text: "Sep 23", icon: Clock4 },
  { text: "3", icon: MessageCircle },
  { text: "5", icon: Folder },
  { text: "5/10", icon: FolderCheck },
];
export default function Draggable({
  id,
  title,
}: {
  id: string | number;
  title: string;
}) {
  const [progress, setProgress] = useState(50);
  const { transition, attributes, listeners, setNodeRef, transform } =
    useSortable({
      id,
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      style={style}
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className="rounded-md min-h-40  flex flex-col justify-between px-3 py-5 bg-white"
    >
      <div className="w-1/4 h-2 rounded-full  bg-success-500" />
      <div className="flex items-center gap-2 justify-between">
        <h3 className="text-xs font-semibold">{title}</h3>
        <div className="grid place-items-center text-xs rounded-full font-medium p-2 bg-error-50">
          <span className="text-error-500 ">P1</span>
        </div>
        <div className="text-xs bg-success-50 rounded-full px-3 py-1.5">
          <span className="text-success-600">Approve</span>
        </div>
      </div>
      <div className="flex justify-between gap-3">
        <div className="flex items-center gap-2 w-3/4">
          <Progress className="w-3/4 bg-gray-100" value={progress} />
          <Label>{progress}%</Label>
        </div>
        <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage
              src="https://github.com/maxleiter.png"
              alt="@maxleiter"
            />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage
              src="https://github.com/evilrabbit.png"
              alt="@evilrabbit"
            />
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>
        </div>
      </div>
      <div className="flex text-xs justify-between w-3/4">
        {dragCardItems.map((item) => (
          <div className="flex items-center gap-1" key={item.text}>
            <item.icon size={15} />
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
