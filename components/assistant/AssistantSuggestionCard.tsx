export default function AssistantSuggestionCard({
  title,
  description,
  icon,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="h-full w-1/4 rounded-lg flex flex-col justify-center gap-2 px-3 shadow-sm">
      <div className="text-primary-500 border border-primary-500 rounded-full size-6 grid place-items-center">
        {icon}
      </div>
      <h3 className="capitalize font-semibold">{title}</h3>
      <p className="text-xs leading-normal">{description}</p>
    </div>
  );
}
