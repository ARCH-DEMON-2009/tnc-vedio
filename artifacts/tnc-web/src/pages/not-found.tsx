import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function NotFound() {
  const [waifuUrl, setWaifuUrl] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://nekosia.cat/api/v2/images/waifu", { headers: { Accept: "application/json" } })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        const url = data?.url;
        if (url?.startsWith("https://")) setWaifuUrl(url);
      })
      .catch(() => undefined);
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6 flex flex-col items-center gap-4">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-gray-900">404 Page Not Found</h1>
          </div>
          {waifuUrl && (
            <img
              src={waifuUrl}
              alt="Random waifu image"
              className="w-full max-w-md mt-4 rounded object-cover"
              loading="lazy"
            />
          )}
          <p className="mt-4 text-sm text-gray-600">
            Did you forget to add the page to the router?
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
