import AssistantSuggestionCard from "@/components/assistant/AssistantSuggestionCard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  ChartNoAxesColumnIncreasing,
  Check,
  Files,
  Heart,
  History,
  Layers,
  Lightbulb,
  Plus,
  Star,
  Telescope,
} from "lucide-react";
import Image from "next/image";

const aiOptions = [
  {
    icon: Lightbulb,
    text: "ai suggestion",
  },
  {
    icon: Telescope,
    text: "ai task generator",
  },
  {
    icon: Layers,
    text: "projects",
  },
  {
    icon: Files,
    text: "files",
  },
  {
    icon: History,
    text: "chat history",
  },
];

const cardDetails = [
  {
    icon: <Check size={17} />,
    title: "smart task planner",
    description:
      "AI suggests new tasks and prioritization strategies to boost productivity",
  },
  {
    icon: <ChartNoAxesColumnIncreasing size={17} />,
    title: "Progress Insights",
    description: "Automatic analysis of project progress",
  },
  {
    icon: <Star size={17} />,
    title: "AI Summary Report",
    description:
      "Weekly intelligent summaries of overall performance and project.",
  },
  {
    icon: <Heart size={17} />,
    title: "Team Health Check",
    description: "Data-driven insights to detect burnout or performance.",
  },
];
export default function Assistant() {
  return (
    <div className=" h-screen flex py-5 gap-3 text-gray-700">
      <div className=" w-1/5 py-5">
        <div className="flex flex-col gap-3  ">
          <Button className="bg-primary-500 capitalize h-10">
            <Plus />
            <span>new chat</span>
          </Button>
          {aiOptions.map((option) => (
            <Button
              variant="ghost"
              className="capitalize h-10   justify-start  text-gray-600"
              key={option.text}
            >
              <option.icon />
              <span>{option.text}</span>
            </Button>
          ))}
        </div>
      </div>
      <Separator orientation="vertical" />
      <div className=" w-4/5 pl-3 ">
        <div className="h-2/4  flex justify-center gap-3 items-center flex-col">
          <div className="size-36">
            <Image
              src="/img/logoimage.png"
              alt="logo"
              width={500}
              height={500}
              className="size-full"
            />
          </div>
          <h1 className="text-3xl text-primary-500 font-semibold">Hi John!</h1>
          <p className="text-center">
            I&apos;m ready to analyze, schedule amd optimize your projects.{" "}
            <br />
            Where shall we begin?
          </p>
        </div>

        {/* AI Suggestions */}
        <div className=" h-1/4 flex gap-5">
          {cardDetails.map((item) => (
            <AssistantSuggestionCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
