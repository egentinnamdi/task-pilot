import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  EllipsisVertical,
  SquareCheck,
  Star,
} from "lucide-react";

export default function ProjectCard({
  title,
  excerpt,
}: {
  title: string;
  excerpt: string;
}) {
  return (
    <div className="w-1/3 flex flex-col gap-5">
      <div className="border rounded-2xl flex flex-col shadow-sm  h-5/6">
        <div className="flex justify-end rounded-t-2xl text-white items-center bg-primary-500 h-1/4">
          <div className="flex gap-3 px-5">
            <Star />
            <EllipsisVertical />
          </div>
        </div>
        <div className="flex text-gray-700  flex-col justify-around flex-1 p-5  ">
          <h2 className="text-2xl font-medium">{title}</h2>
          <p>{excerpt}</p>
          <div className="flex gap-3">
            <SquareCheck />
            <span>Tasks: 50/64</span>
          </div>
        </div>
      </div>
      <div className="flex justify-between h-1/6 items-center ">
        <ChevronLeft />
        <div className="flex border-2 rounded-md p-2 w-5/6 justify-around text-sm items-center">
          <span>Learn UI</span>
          <div className="flex gap-3 items-center">
            <SquareCheck />
            <span>50/64</span>
          </div>
          <div className="flex gap-3 items-center">
            <Calendar />
            <span>Jun 20, 2023</span>
          </div>
        </div>
        <ChevronRight />
      </div>
    </div>
  );
}
