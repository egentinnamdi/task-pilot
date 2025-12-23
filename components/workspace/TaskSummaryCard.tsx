import { cn } from "@/lib/utils";
import { MoveUpRight } from "lucide-react";
import React from "react";

export default function TaskSummaryCard({
  title,
  icon,
  bgColor,
  iconColor,
}: {
  title: string;
  icon: React.ReactNode;
  bgColor: string;
  iconColor: string;
}) {
  return (
    <div
      className={cn(
        " rounded-2xl flex flex-col gap-4 bg-gray-200 px-5 py-7 w-1/4",
        bgColor
      )}
    >
      <div
        className={cn(
          "size-12 bg-gray-500 text-white  rounded-full grid place-items-center",
          iconColor
        )}
      >
        {icon}
      </div>
      <h3 className="text-xl text-gray-900 ">{title}</h3>
      <p className="flex items-center text-lg">
        <span className="text-3xl font-semibold">12</span>/35
      </p>
      <div className="flex gap-3">
        <div className="grid bg-white rounded-full text-green-800 size-7 place-items-center ">
          <MoveUpRight size={15} />
        </div>
        <span>15% more than last month</span>
      </div>
    </div>
  );
}
