import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, PlusCircle } from "lucide-react";

const presetWorkouts = [
  {
    title: "Boxing Essentials",
    description: "Master the fundamentals with this classic boxing workout.",
    tags: ["Boxing", "Beginner", "Cardio"],
    details: [
        "10 min jump rope",
        "5 rounds shadow boxing",
        "5 rounds heavy bag",
        "3 rounds speed bag",
    ]
  },
  {
    title: "Muay Thai Power",
    description: "Develop explosive power in your kicks, knees, and elbows.",
    tags: ["Muay Thai", "Intermediate", "Power"],
     details: [
        "Clinch work and drills",
        "5 rounds of pad work",
        "Heavy bag conditioning",
        "Technique sparring",
    ]
  },
  {
    title: "BJJ Drilling",
    description: "Sharpen your ground game with focused solo and partner drills.",
    tags: ["BJJ", "All Levels", "Technique"],
     details: [
        "Movement drills",
        "Submission chains",
        "Guard passing series",
        "Positional sparring",
    ]
  },
];


export default function WorkoutTemplatesPage() {
  return (
    <div className="container mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Workout Templates</h1>
        <p className="text-muted-foreground mt-2 text-lg">Choose a pre-set routine or build your own from scratch.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Custom Workout Card */}
        <Card className="border-primary border-2 flex flex-col justify-center items-center text-center p-6">
            <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full p-3">
                    <PlusCircle className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="mt-4">Create Your Own</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Build a workout tailored to your specific goals and needs.</p>
            </CardContent>
            <CardFooter>
                 <Button>Start Building</Button>
            </CardFooter>
        </Card>

        {/* Preset Workout Cards */}
        {presetWorkouts.map((workout) => (
            <Card key={workout.title} className="flex flex-col">
              <CardHeader>
                <CardTitle>{workout.title}</CardTitle>
                <CardDescription>{workout.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <ul className="space-y-2 text-sm text-muted-foreground">
                    {workout.details.map(detail => (
                         <li key={detail} className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-primary" />
                            <span>{detail}</span>
                        </li>
                    ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                    {workout.tags.map(tag => (
                        <div key={tag} className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground">{tag}</div>
                    ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Start Workout</Button>
              </CardFooter>
            </Card>
        ))}
      </div>
    </div>
  );
}
