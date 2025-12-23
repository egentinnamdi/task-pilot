import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import WorkspaceItem from "@/components/workspace/WorkspaceItem";
import { Bell, Search, Settings } from "lucide-react";

export default function Workspace() {
  return (
    <div className=" flex flex-col gap-10 p-10">
      <div className="flex justify-between items-center ">
        <div className="  w-2/5">{/* <div><Logo /></div> */}</div>
        <div className="flex justify-around  items-center w-3/5">
          <InputGroup className="h-11 w-2/4">
            <InputGroupInput placeholder="Search" />
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
          </InputGroup>
          <div className="flex  items-center  flex-1 justify-center gap-5">
            <Avatar className="size-10">
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-lg font-semibold">Moni Ray</span>
              <span className="text-gray-400">Admin</span>
            </div>
            <div className="border rounded-md size-12 text-gray-500 grid place-items-center">
              <Bell />
            </div>
            <div className="border rounded-md size-12 text-gray-500 grid place-items-center">
              <Settings />
            </div>
          </div>
        </div>
      </div>
      <div className="px-10 flex flex-col gap-10">
        <WorkspaceItem isEmpty={true} />
        <WorkspaceItem isEmpty={false} />
        <WorkspaceItem isEmpty={false} />
      </div>
    </div>
  );
}
