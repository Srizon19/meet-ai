import { Button } from "@/components/ui/button";


export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Welcome to MeetAI</h1>
      <p className="text-lg">Your AI-powered meeting assistant.</p>
      <Button variant="destructive">Get Started</Button>
    </div>
  );
}
