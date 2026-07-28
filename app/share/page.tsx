import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

interface Props {
  searchParams: Promise<{ name?: string; institution?: string }>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const name = params.name || "Pledge Participant";
  const institution = params.institution ? ` (${params.institution})` : "";
  const title = `${name}'s Terranova 26 Certificate of Achievement`;
  const description = `${name}${institution} has taken the Terranova 26 Pledge! Committed to sustainable development across all levels - from the couch to campus.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: "/certificate-template.png",
          width: 1200,
          height: 800,
          alt: `${name}'s Terranova 26 Certificate`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/certificate-template.png"],
    },
  };
}

export default async function SharePage({ searchParams }: Props) {
  const params = await searchParams;
  const name = params.name || "Participant";
  const institution = params.institution || "";

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 text-center space-y-6">
        <div className="flex justify-center mb-4">
          <Image
            src="/terranova-logo.png"
            alt="Terranova 26 Logo"
            width={160}
            height={60}
            className="h-16 w-auto object-contain"
          />
        </div>

        <h1 className="text-3xl font-extrabold text-green-900">
          Terranova 26 Certificate of Achievement
        </h1>

        <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-green-800">
          <p className="text-xl font-bold">{name}</p>
          {institution && (
            <p className="text-md text-green-700 mt-1">{institution}</p>
          )}
          <p className="mt-4 text-sm text-gray-600">
            Has officially taken the Terranova 26 Pledge for Sustainable Development Goals!
          </p>
        </div>

        <p className="text-gray-600 text-sm">
          Join the movement for a sustainable future. Take the pledge and earn your personalized certificate!
        </p>

        <div>
          <Link
            href="/"
            className="inline-block bg-green-700 hover:bg-green-800 text-white font-semibold px-8 py-3 rounded-lg shadow transition-colors"
          >
            Take the Terranova 26 Pledge
          </Link>
        </div>
      </div>
    </div>
  );
}
