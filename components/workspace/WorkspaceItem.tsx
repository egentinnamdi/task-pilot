import { ChartPie, Plus, Settings } from "lucide-react";
import { Button } from "../ui/button";
import ProjectCard from "./ProjectCard";

export default function WorkspaceItem({ isEmpty }: { isEmpty: boolean }) {
  return (
    <div className=" min-h-40 flex   flex-col gap-10">
      <div className="flex items-center gap-10 text-gray-600">
        <div>
          <span>Dev Chronicles</span>
        </div>
        <div className="flex items-center gap-1">
          <ChartPie />
          <span>Overview</span>
        </div>
        <div className="flex gap-1 items-center">
          <Settings />
          <span>Settings</span>
        </div>
        <Button className="bg-primary-500  font-light h-10">
          <Plus />
          <span>Create Project</span>
        </Button>
      </div>
      {isEmpty ? (
        <div className="flex-1  grid place-items-center">
          <div className="text-center  w-3/4 py-7 rounded-md border-2 border-dashed ">
            <p>
              No project has been created yet
              <Button variant="link" className="text-primary-500 font-normal">
                make one!
              </Button>
            </p>
          </div>
        </div>
      ) : (
        <div className="flex justify-between gap-10 min-h-72 ">
          <ProjectCard
            title="Marketing Team"
            excerpt="The development team builds and maintains the product."
          />
          <ProjectCard
            title="Marketing Team"
            excerpt="The development team builds and maintains the product."
          />
          <div className="border-2 flex justify-center flex-col gap-3 text-gray-500 items-center w-1/3 border-dashed rounded-2xl">
            <Plus />
            <span>Add New Projects</span>
          </div>
        </div>
      )}
    </div>
  );
}
