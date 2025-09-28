import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import data from "@/lib/data.json";
import { createFileRoute } from "@tanstack/react-router";
import {
  ChevronRightIcon,
  FacebookIcon,
  GithubIcon,
  GlobeIcon,
  InstagramIcon,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <div className="max-w-4xl mx-auto mt-3 px-3">
      <Card className="w-full">
        <CardHeader className="flex gap-10">
          <img src={data.image} width={80} height={80} alt={data.name} />
          <div>
            <CardTitle className="text-5xl">Hi I'm {data.name}</CardTitle>
            <CardDescription className="text-xl">
              {data.description}
            </CardDescription>
          </div>
        </CardHeader>
      </Card>
      <Card className="mt-2 p-2">
        {data.links.map((link) => (
          <Card key={link.name} className="gap-2 px-2">
            <div className="flex flex-row justify-between items-center">
              <div className="flex flex-row gap-1">
                <IconComponent name={link.icon} />
                <p className="font-semibold">{link.name}</p>
              </div>
              <Button asChild>
                <a href={link.link} rel="noopener noreferrer" target="_blank">
                  <ChevronRightIcon />
                </a>
              </Button>
            </div>
          </Card>
        ))}
      </Card>
    </div>
  );
}

const icons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  github: GithubIcon,
  website: GlobeIcon,
};

function IconComponent({ name, ...props }: { name: keyof typeof icons }) {
  const Icon = icons[name];

  if (!Icon) {
    return null;
  }

  return <Icon {...props} />;
}
