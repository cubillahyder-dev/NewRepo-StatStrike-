import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const challenges = [
  {
    title: "500 Kicks in a Month",
    description: "Test your endurance and technique by landing 500 kicks this month.",
    progress: 45,
    imageId: "challengeKick",
    participants: "1.2k participants",
  },
  {
    title: "Monthly Sparring Marathon",
    description: "Complete 20 rounds of quality sparring with different partners.",
    progress: 80,
    imageId: "challengeSpar",
    participants: "850 participants",
  },
  {
    title: "Core Crusher",
    description: "Strengthen your core with 30 consecutive days of ab workouts.",
    progress: 15,
    imageId: "challengeAbs",
    participants: "2.3k participants",
  },
];

export default function ChallengesPage() {
  return (
    <div className="container mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Community Challenges</h1>
        <p className="text-muted-foreground mt-2 text-lg">Join a challenge and push your limits with the community.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {challenges.map((challenge) => {
          const image = PlaceHolderImages.find(img => img.id === challenge.imageId);
          return (
            <Card key={challenge.title} className="overflow-hidden flex flex-col">
              {image && (
                <div className="relative h-48 w-full">
                  <Image
                    src={image.imageUrl}
                    alt={challenge.title}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{challenge.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-4">{challenge.description}</p>
                <div>
                  <div className="flex justify-between items-center mb-1">
                     <span className="text-sm font-medium">{challenge.participants}</span>
                     <span className="text-sm font-bold text-primary">{challenge.progress}%</span>
                  </div>
                  <Progress value={challenge.progress} />
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Join Challenge</Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
