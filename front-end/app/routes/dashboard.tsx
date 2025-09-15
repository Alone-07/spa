import type { Route } from "./+types/dashboard";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Website dashboard" },
  ];
}

export default function Dashboard() {
    return <h1>Hii.......</h1>
}