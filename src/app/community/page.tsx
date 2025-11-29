import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { MessageCircle, Heart, Share2 } from "lucide-react";

const feedItems = [
  {
    userId: "avatar2",
    userName: "Kenji Tanaka",
    userHandle: "@kenji_kicks",
    postText: "New PR on the heavy bag today! Feeling powerful. #boxing #power",
    imageId: "workoutClip1",
    likes: 125,
    comments: 12,
  },
  {
    userId: "avatar3",
    userName: "Isabella Rossi",
    userHandle: "@bella_brawler",
    postText: "Working on those switch kicks. Consistency is key!",
    imageId: "workoutClip2",
    likes: 230,
    comments: 28,
  },
];

const leaderboard = [
  { rank: 1, name: "Alex Volkov", belt: "Black", points: 15000, userId: "avatar4" },
  { rank: 2, name: "Isabella Rossi", belt: "Brown", points: 13200, userId: "avatar3" },
  { rank: 3, name: "Kenji Tanaka", belt: "Brown", points: 12800, userId: "avatar2" },
  { rank: 12, name: "John Doe", belt: "Blue", points: 7800, userId: "avatar1" },
];

export default function CommunityPage() {
  return (
    <div className="container mx-auto">
       <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Community Hub</h1>
        <p className="text-muted-foreground mt-2 text-lg">Connect, compete, and grow with fellow martial artists.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {feedItems.map((item, index) => {
            const userAvatar = PlaceHolderImages.find(p => p.id === item.userId);
            const postImage = PlaceHolderImages.find(p => p.id === item.imageId);
            return (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Avatar>
                    {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={item.userName} />}
                    <AvatarFallback>{item.userName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{item.userName}</p>
                    <p className="text-sm text-muted-foreground">{item.userHandle}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">{item.postText}</p>
                  {postImage && (
                     <div className="relative aspect-video rounded-lg overflow-hidden border">
                        <Image
                        src={postImage.imageUrl}
                        alt="Workout clip"
                        fill
                        className="object-cover"
                        data-ai-hint={postImage.imageHint}
                        />
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button variant="ghost" size="sm" className="flex items-center gap-2">
                        <Heart size={16} /> {item.likes}
                    </Button>
                     <Button variant="ghost" size="sm" className="flex items-center gap-2">
                        <MessageCircle size={16} /> {item.comments}
                    </Button>
                     <Button variant="ghost" size="sm" className="flex items-center gap-2">
                        <Share2 size={16} /> Share
                    </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <h2 className="text-2xl font-bold">Leaderboard</h2>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rank</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Belt</TableHead>
                    <TableHead className="text-right">Points</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaderboard.map((user) => {
                    const avatar = PlaceHolderImages.find(p => p.id === user.userId);
                    return (
                    <TableRow key={user.rank}>
                      <TableCell className="font-bold">{user.rank}</TableCell>
                      <TableCell className="flex items-center gap-2">
                        <Avatar className="w-8 h-8">
                            {avatar && <AvatarImage src={avatar.imageUrl} alt={user.name} />}
                           <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {user.name}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{user.belt}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono">{user.points}</TableCell>
                    </TableRow>
                  )})}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
