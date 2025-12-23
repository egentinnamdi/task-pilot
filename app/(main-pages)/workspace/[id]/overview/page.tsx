"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  ChartNoAxesCombined,
  Check,
  Clock4,
  Plus,
  UserRoundCog,
} from "lucide-react";
import { useParams } from "next/navigation";
import TaskSummaryCard from "@/components/workspace/TaskSummaryCard";
import Selector from "@/components/Selector";
import { ChartLineMultiple } from "@/components/workspace/ChartLineMultiple";
import { ChartBarMultiple } from "@/components/workspace/ChartBarMultiple";
import { ChartRadialStacked } from "@/components/workspace/ChartRadialStacked";

export default function Overview() {
  const { id } = useParams();
  console.log(id);
  return (
    <div className="min-h-screen  py-10 flex flex-col gap-14">
      <div className="flex justify-between items-center">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Amazon</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Overview</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className=" flex items-center gap-5 text-gray-500 ">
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
          <span>+12</span>
          <Button className="h-10" variant="outline">
            <Plus />
            <span>Add Member</span>
          </Button>
        </div>
      </div>

      {/* Task Summary */}
      <div className="flex flex-col gap-7">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Task Summary</h2>
          <div className="flex gap-5">
            <Selector title="Marketing project" />
            <Selector title="Monthly" />
          </div>
        </div>

        <div className="flex gap-5  rounded-2xl  py-5 shadow-xs">
          {/* Task Summary Card */}
          <TaskSummaryCard
            bgColor="bg-success-50"
            iconColor="bg-success-500"
            icon={<Check />}
            title="Completed Tasks"
          />
          <TaskSummaryCard
            bgColor="bg-info-50"
            iconColor="bg-primary-300"
            icon={<ChartNoAxesCombined />}
            title="In Progress Tasks"
          />
          <TaskSummaryCard
            bgColor="bg-warning-50"
            iconColor="bg-warning-500"
            icon={<UserRoundCog />}
            title="Task Pending Approval"
          />
          <TaskSummaryCard
            bgColor="bg-error-50"
            iconColor="bg-error-500"
            icon={<Clock4 />}
            title="Upcoming Tasks"
          />
        </div>
      </div>

      {/* Line Charts */}
      <div className="flex min-h-72 gap-10">
        <div className="w-2/4  ">
          <ChartLineMultiple
            title="Weekly Task Load"
            description="3 Projects 32 Tasks"
          />
        </div>
        <div className="w-2/4  ">
          <ChartLineMultiple
            title="Project Progress"
            description="3 Projects 32 Tasks"
          >
            <Selector title="Monthly" />
          </ChartLineMultiple>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="flex justify-between gap-10">
        <ChartBarMultiple title="Project Workload" />
        <ChartRadialStacked title="Task Completion Rate">
          <Selector title="All" />
        </ChartRadialStacked>
      </div>
    </div>
  );
}
