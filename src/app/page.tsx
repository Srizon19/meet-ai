"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export default function Home() {
  const { data: session } = authClient.useSession();
  //const session = null;
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [password, setPassword] = React.useState("");
  console.log('Auth client in Home component:', authClient.signUp);
  const onSubmit = async () => {
    const { data, error } = await authClient.signUp.email({
      email,
      password,
      name,
    });
    if (error) {
      console.error("Error creating user:", error);
    } else {
      console.log("User created successfully:", data);
    }
  };

  if (session) {
    return (
      <div>
        <h1 className="text-3xl font-bold">Welcome, {session.user.name}</h1>
        <p className="text-lg">Your AI-powered meeting assistant.</p>
        <Button onClick={() => authClient.signOut()}>Sign Out</Button>
      </div>
    );
  }
  return (
    <div>
      <h1 className="text-3xl font-bold">Welcome to MeetAI</h1>
      <p className="text-lg">Your AI-powered meeting assistant.</p>
      <div className="flex flex-col gap-4 mt-4">
        <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button onClick={onSubmit} variant="outline" size={"lg"}>Create User</Button>
      </div>

    </div>
  );
}
