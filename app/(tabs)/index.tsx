import { useEffect } from "react";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the login page immediately
    router.replace("/login-form")
  }, []);

  return null; // blank page while redirecting
}
