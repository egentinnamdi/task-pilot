"use client";
import TopNav from "@/components/workspace/TopNav";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Archive,
  ChartNoAxesGantt,
  Earth,
  Filter,
  Kanban,
  Plus,
  Table2,
} from "lucide-react";
import KanbanBoard from "@/components/workspace/KanbanBoard";
import { Button } from "@/components/ui/button";
const taskTabs = [
  { title: "kanban", icon: Kanban },
  { title: "table", icon: Table2 },
  { title: "timeline", icon: ChartNoAxesGantt },
  { title: "galaxy view", icon: Earth },
  { title: "archive", icon: Archive },
];
export default function Tasks() {
  return (
    <div className="py-10 flex flex-col gap-10">
      <TopNav />
      <Tabs defaultValue="kanban" className=" flex flex-col gap-10 ">
        <div className="flex justify-between items-center">
          <TabsList className="bg-inherit flex gap-5">
            {taskTabs.map((tab) => (
              <TabsTrigger
                key={tab.title}
                className="capitalize data-[state=active]:shadow-none data-[state=active]:py-5 data-[state=active]:border-b-2 data-[state=active]:border-b-primary-500 data-[state=active]:text-primary-500  text-gray-700 font-normal text-base"
                value={tab.title}
              >
                <tab.icon />
                <span>{tab.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          <div className=" flex gap-5">
            <Button variant="outline">
              <Filter />
              <span>Filter</span>
            </Button>
            <Button className="bg-primary-500">
              <Plus />
              <span>Add List</span>
            </Button>
          </div>
        </div>

        {/* Kanban */}
        <TabsContent value="kanban" className="">
          <KanbanBoard />
        </TabsContent>
        <TabsContent value="table">table</TabsContent>
        <TabsContent value="timeline">timeline</TabsContent>
        <TabsContent value="galaxy view">galaxy view</TabsContent>
        <TabsContent value="archive">archive</TabsContent>
      </Tabs>
    </div>
  );
}
