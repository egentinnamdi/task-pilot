import React, { useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  ChartPie,
  Fan,
  FolderCog,
  Layers,
  MessageCircleWarning,
  SquareCheck,
  Timer,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import Logo from "./Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

// This is sample data.
const data = {
  navMain: [
    {
      title: "Main menu",
      url: "#",
      items: [
        {
          icon: ChartPie,
          title: "Overview",
          url: routes.overview,
        },
        {
          icon: Layers,
          title: "Projects",
          url: "/workspace/1/projects",
        },
      ],
    },
    {
      title: "Project view",
      url: "#",
      items: [
        {
          icon: SquareCheck,
          title: "Tasks",
          url: "#",
        },
        {
          icon: Timer,
          title: "Planner",
          url: "#",
        },
        {
          icon: Fan,
          title: "AI Assistant",
          url: routes.assistant,
        },
        {
          icon: FolderCog,
          title: "Project Management",
          url: "#",
        },
        {
          icon: MessageCircleWarning,
          title: "Help & Support",
          url: "#",
        },
      ],
    },
  ],
};
const projects = ["Marketing", "Development", "Support"];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const title = pathname.split("/").at(-1);
  const [isOpen, setIsOpen] = useState(false);
  const sidebar = useSidebar();
  return (
    <Sidebar {...props}>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <SidebarHeader className="bg-white">
          <Logo />
          <Select>
            <SelectTrigger className="w-full h-10!">
              <SelectValue placeholder="Workspace" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Fruits</SelectLabel>
                <SelectItem value="apple">Apple</SelectItem>
                <SelectItem value="banana">Banana</SelectItem>
                <SelectItem value="blueberry">Blueberry</SelectItem>
                <SelectItem value="grapes">Grapes</SelectItem>
                <SelectItem value="pineapple">Pineapple</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </SidebarHeader>
        <SidebarContent className="bg-white h-full">
          {/* We create a SidebarGroup for each parent. */}
          {data.navMain.map((item) => (
            <SidebarGroup key={item.title}>
              <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-5 text-gray-500">
                  {item.items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      {item.title === "Projects" ? (
                        <div className="flex flex-col gap-3">
                          <SidebarMenuButton
                            asChild
                            className="data-[active=true]:text-primary-500"
                            isActive={
                              title === item.title.toLowerCase() ||
                              pathname.includes(item.title.toLowerCase())
                            }
                          >
                            <CollapsibleTrigger className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="p-2 border rounded-md">
                                  <item.icon size={15} />
                                </div>
                                <span>{item.title} </span>
                              </div>
                              <ChevronsUpDown />
                            </CollapsibleTrigger>
                          </SidebarMenuButton>

                          <CollapsibleContent className="flex border-l-2 mx-3 flex-col gap-2">
                            {projects.map((project) => (
                              <Link
                                href={routes.project(project.toLowerCase())}
                                key={project}
                                className={cn(
                                  "px-3  py-2 hover:bg-gray-100 hover:rounded-md  text-sm",
                                  (title === project.toLowerCase() ||
                                    pathname.includes(project.toLowerCase())) &&
                                    "text-primary-500"
                                )}
                              >
                                {project}
                              </Link>
                            ))}
                          </CollapsibleContent>
                        </div>
                      ) : (
                        <SidebarMenuButton
                          asChild
                          onClick={() => sidebar.setOpen(title === "assistant")}
                          className={cn("data-[active=true]:text-primary-500")}
                          isActive={pathname === item.url}
                        >
                          <Link href={item.url}>
                            <div className="p-2 border rounded-md">
                              <item.icon size={15} />
                            </div>
                            <span>{item.title} </span>
                          </Link>
                        </SidebarMenuButton>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarRail />
      </Collapsible>
    </Sidebar>
  );
}
