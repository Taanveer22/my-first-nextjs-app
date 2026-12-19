import Link from "next/link";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin", "greek"],
});

export const metadata = {
  title: "About",
  description:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, accusantium",
};

const AboutPage = () => {
  return (
    <div className={`${roboto.className} space-y-6 max-w-4xl mx-auto my-12`}>
      {/* Learn More Section */}
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">Learn More</h2>
        <p>
          To learn more about Next.js, take a look at the following resources:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <Link
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              Next.js Documentation
            </Link>{" "}
            - learn about Next.js features and API.
          </li>
          <li>
            <Link
              href="https://nextjs.org/learn"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              Learn Next.js
            </Link>{" "}
            - an interactive Next.js tutorial.
          </li>
        </ul>
        <p>
          You can check out{" "}
          <Link
            href="https://github.com/vercel/next.js"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            the Next.js GitHub repository
          </Link>{" "}
          - your feedback and contributions are welcome!
        </p>
      </section>

      {/* Deploy on Vercel Section */}
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">Deploy on Vercel</h2>
        <p>
          The easiest way to deploy your Next.js app is to use the{" "}
          <Link
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            Vercel Platform
          </Link>{" "}
          from the creators of Next.js.
        </p>
        <p>
          Check out our{" "}
          <Link
            href="https://nextjs.org/docs/app/getting-started/deploying"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            Next.js deployment documentation
          </Link>{" "}
          for more details.
        </p>
      </section>
    </div>
  );
};

export default AboutPage;
